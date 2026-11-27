/* Sanity checks over app/data/*.js, run with node (not part of the site): every offer has the required fields, no
   required field is null, prices are whole cents inside a plausible band for the product, ids resolve, and dates are
   well formed. Exits non-zero on the first problem it finds. */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const file of ['app/data/stores.js', 'app/data/products.js', 'app/data/offers.js']) {
  vm.runInContext(readFileSync(join(root, file), 'utf8'), sandbox, { filename: file });
}

const DF = sandbox.DF;
const problems = [];
const REQUIRED = ['productId', 'storeId', 'url', 'price', 'listPrice', 'checkedAt', 'sourceUrl'];
const ids = new Set();

for (const offer of DF.offers) {
  const where = offer.id ?? '(no id)';
  for (const key of REQUIRED) {
    const v = offer[key];
    if (v === undefined || v === null || v === '') problems.push(`${where}: ${key} missing or empty`);
  }
  if (ids.has(offer.id)) problems.push(`${where}: duplicate offer id`);
  ids.add(offer.id);

  if (!Number.isInteger(offer.price) || offer.price <= 0) problems.push(`${where}: price is not a positive integer of cents`);
  if (!Number.isInteger(offer.listPrice) || offer.listPrice < offer.price) problems.push(`${where}: listPrice below price or not integer`);
  if (offer.price < 1000) problems.push(`${where}: price ${offer.price} below $10 — implausible for this catalogue`);
  if (offer.price > 800000) problems.push(`${where}: price ${offer.price} above $8,000 — implausible for this catalogue`);
  if (offer.listPrice > 800000) problems.push(`${where}: listPrice ${offer.listPrice} above $8,000`);

  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?\+07:00$/.test(String(offer.checkedAt))) problems.push(`${where}: checkedAt not ISO with +07:00`);
  for (const key of ['url', 'sourceUrl']) {
    if (!/^https:\/\//.test(String(offer[key]))) problems.push(`${where}: ${key} is not https`);
  }
  if (!DF.products.some((p) => p.id === offer.productId)) problems.push(`${where}: productId ${offer.productId} not in products`);
  if (!DF.stores.some((s) => s.id === offer.storeId)) problems.push(`${where}: storeId ${offer.storeId} not in stores`);

  const hasMedian = offer.median90 !== null && offer.median90 !== undefined;
  const hasLow = offer.low90 !== null && offer.low90 !== undefined;
  if (hasMedian !== hasLow) problems.push(`${where}: median90 and low90 must be both set or both null`);
  if (hasMedian && (!Number.isInteger(offer.median90) || !Number.isInteger(offer.low90))) problems.push(`${where}: history not integer cents`);
  if (hasLow && !/^\d{4}-\d{2}-\d{2}$/.test(String(offer.low90Date))) problems.push(`${where}: low90Date not YYYY-MM-DD while low90 is set`);
  if (!hasLow && offer.low90Date !== null && offer.low90Date !== undefined) problems.push(`${where}: low90Date set while low90 is null`);
  if (!/^\d{2}$/.test(String(offer.id).slice(1))) problems.push(`${where}: offer id should look like o01`);
}

const priced = DF.offers.filter((o) => Number.isInteger(o.price) && o.price > 0);
console.log(`stores ${DF.stores.length}, products ${DF.products.length}, offers ${DF.offers.length}, with baseline ${DF.offers.filter((o) => o.median90 != null).length}`);
if (priced.length) {
  console.log(`price band $${(Math.min(...priced.map((o) => o.price)) / 100).toFixed(2)} – $${(Math.max(...priced.map((o) => o.price)) / 100).toFixed(2)}`);
}
if (problems.length) {
  for (const p of problems) console.error('FAIL', p);
  process.exit(1);
}
console.log('offers OK');
