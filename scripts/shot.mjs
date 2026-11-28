/* Screenshot helper (not part of the site): drives a headless Chromium over the DevTools protocol using only Node's
   standard library, because the Chromium in this VM refuses to write files through its own --screenshot flag.
   Usage: node scripts/shot.mjs <url> <outfile> <width> <height> [--dom]
   Prints the number of .card nodes the page rendered, and with --dom dumps the grid's text. */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';

const CHROME = process.env.CHROME_BIN || '/opt/meta-chromium/chrome';
const PORT = Number(process.env.CDP_PORT || 9222);
const PROFILE = process.env.CHROME_PROFILE || '/tmp/chrome-shot-profile';

const [url, outfile, w, h] = process.argv.slice(2);
if (!url || !outfile || !w || !h) {
  console.error('usage: node scripts/shot.mjs <url> <outfile> <width> <height> [--dom]');
  process.exit(2);
}
const dumpDom = process.argv.includes('--dom');
const width = Number(w);
const height = Number(h);

/* The Chromium payload here will not start without this policy file; "all origins" is the form it accepts. */
const policyPath = '/tmp/hatch-webgl-all-origins.txt';
const policy = 'hatch-webgl-all-origins-v1\n';
writeFileSync(policyPath, policy);
const policySha = createHash('sha256').update(readFileSync(policyPath)).digest('hex');

/* Proxy choice is env-driven so a blocked network can be diagnosed one variant at a time: PROXY_MODE=egress routes
   through the VM's egress proxy but bypasses loopback, PROXY_MODE=none adds no proxy flag at all, unset adds nothing. */
const proxyFlags = [];
if (process.env.PROXY_MODE === 'egress') {
  proxyFlags.push('--proxy-server=http://hatch-egress-proxy:3128', '--proxy-bypass-list=localhost;127.0.0.1');
} else if (process.env.PROXY_MODE === 'none') {
  proxyFlags.push('--no-proxy-server');
}

const extraFlags = (process.env.EXTRA_FLAGS || '').split(' ').filter(Boolean);

const chrome = spawn(CHROME, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--disable-dev-shm-usage',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  ...proxyFlags,
  ...extraFlags,
  '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + PROFILE,
  '--hatch-webgl-allowed-domains-file=' + policyPath,
  '--hatch-webgl-allowed-domains-sha256=' + policySha,
  'about:blank'
], { stdio: ['ignore', 'ignore', 'pipe'] });

let chromeErr = '';
chrome.stderr.on('data', (d) => { chromeErr += d.toString(); });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForCdp() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return await r.json();
    } catch (e) { /* not up yet */ }
    await sleep(500);
  }
  throw new Error('CDP did not come up on port ' + PORT + '\n' + chromeErr.slice(-800));
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const events = new Map();
  const listeners = new Map();

  const ready = new Promise((res, rej) => {
    ws.onopen = () => res();
    ws.onerror = (e) => rej(new Error('ws error: ' + (e.message || 'unknown')));
  });

  ws.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    if (data.id && pending.has(data.id)) {
      const { resolve: r, reject: j } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) j(new Error(data.method + ': ' + data.error.message));
      else r(data.result);
    } else if (data.method) {
      const persistent = listeners.get(data.method) || [];
      for (const fn of persistent) fn(data.params);
      const list = events.get(data.method) || [];
      events.set(data.method, []);
      for (const fn of list) fn(data.params);
    }
  };

  const send = (method, params = {}) => new Promise((r, j) => {
    const myId = ++id;
    pending.set(myId, { resolve: r, reject: j });
    ws.send(JSON.stringify({ id: myId, method, params }));
  });

  const once = (method, timeoutMs = 15000) => new Promise((r) => {
    const list = events.get(method) || [];
    let done = false;
    const finish = (params) => { if (!done) { done = true; r(params); } };
    list.push(finish);
    events.set(method, list);
    setTimeout(() => finish(null), timeoutMs);
  });

  return { ready, send, once, close: () => ws.close(), on: (m, fn) => {
    const l = listeners.get(m) || []; l.push(fn); listeners.set(m, l);
  } };
}

(async () => {
  try {
    const version = await waitForCdp();
    const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const page = cdp(target.webSocketDebuggerUrl);
    await page.ready;

    await page.send('Page.enable');
    await page.send('Runtime.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 1, mobile: width < 500
    });

    await page.send('Network.enable');
    page.on('Network.loadingFailed', (p) => { if (process.env.SHOT_DEBUG) console.log('LOADFAIL:', JSON.stringify(p)); });

    /* BLOCK_NETWORK=1 refuses every host except the local app, which is how the offline gate is proved: if the page
       still renders, nothing it needs came off the network. */
    if (process.env.BLOCK_NETWORK === '1') {
      await page.send('Network.setBlockedURLs', { urls: ['http://*', 'https://*'] });
      page.on('Network.requestWillBeSent', (p) => {
        if (process.env.SHOT_DEBUG) console.log('REQ:', p.request.url.slice(0, 120));
      });
    }

    await page.send('Page.navigate', { url });
    await page.once('Page.loadEventFired');
    await sleep(1500);

    const failed = await page.send('Runtime.evaluate', {
      expression: `(() => { try { const e = performance.getEntriesByType('navigation')[0]; return e ? e.name : 'none'; } catch (x) { return 'err'; } })()`,
      returnByValue: true
    });
    if (process.env.SHOT_DEBUG) console.log('NAV:', failed.result.value);

    const countExpr = `document.querySelectorAll('#grid .card').length`;
    const cards = await page.send('Runtime.evaluate', { expression: countExpr, returnByValue: true });
    const count = cards.result.value;

    if (dumpDom) {
      const diag = await page.send('Runtime.evaluate', {
        expression: `(() => {
          const out = {};
          out.hasDF = typeof window.DF;
          out.offers = window.DF && window.DF.offers ? window.DF.offers.length : null;
          out.products = window.DF && window.DF.products ? window.DF.products.length : null;
          out.render = window.DF && window.DF.render ? Object.keys(window.DF.render) : null;
          out.err = window.__err || null;
          out.count = document.getElementById('count') ? document.getElementById('count').textContent : null;
          out.gridHTML = (document.getElementById('grid') || {}).innerHTML ? document.getElementById('grid').innerHTML.slice(0,300) : '';
          out.bodyView = document.body.getAttribute('data-view');
          out.location = location.href;
          out.title = document.title;
          out.readyState = document.readyState;
          out.scrollW = document.documentElement.scrollWidth;
          out.clientW = document.documentElement.clientWidth;
          out.overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
          out.detail = (document.getElementById('detail') || {}).innerText ? document.getElementById('detail').innerText.slice(0, 400) : '';
          out.stats = document.getElementById('stats') ? document.getElementById('stats').innerText.replace(/\\s+/g, ' ') : null;
          /* A card counts as visible only when its whole box sits inside the viewport: a card clipped by the
             bottom edge is not readable, so counting it would overstate what a screenshot shows. */
          out.visibleCards = (() => {
            const vw = window.innerWidth, vh = window.innerHeight;
            return Array.prototype.filter.call(document.querySelectorAll('#grid .card'), (c) => {
              const r = c.getBoundingClientRect();
              return r.top >= 0 && r.left >= 0 && r.bottom <= vh + 0.5 && r.right <= vw + 0.5 && r.height > 0;
            }).length;
          })();
          out.firstCardTop = (() => {
            const c = document.querySelector('#grid .card');
            return c ? Math.round(c.getBoundingClientRect().top) : null;
          })();
          out.cardHeight = (() => {
            const c = document.querySelector('#grid .card');
            return c ? Math.round(c.getBoundingClientRect().height) : null;
          })();
          out.gridCols = (() => {
            const g = document.getElementById('grid');
            if (!g) return null;
            return getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length;
          })();
          out.head = document.documentElement.outerHTML.slice(0, 200);
          return out;
        })()`,
        returnByValue: true
      });
      console.log('CARDS:', count);
      console.log(JSON.stringify(diag.result.value, null, 2));
    } else {
      const shot = await page.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      mkdirSync(dirname(resolve(outfile)), { recursive: true });
      writeFileSync(outfile, Buffer.from(shot.data, 'base64'));
      console.log('CARDS:', count, 'BYTES:', Buffer.from(shot.data, 'base64').length);
    }

    page.close();
    await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
  } catch (err) {
    console.error('FAILED:', err.message);
    process.exitCode = 1;
  } finally {
    chrome.kill('SIGTERM');
    await sleep(400);
    try { chrome.kill('SIGKILL'); } catch (e) { /* already gone */ }
  }
})();
