/* Routing: the whole view lives in the hash, so a filtered list can be reloaded, shared or photographed without losing
   state. Two routes — #/ for the grid and #/p/<productId> for one product — and the list's filters ride along as query
   pairs (cat, store, signal, min, q, sort). */
(function () {
  var DF = (window.DF = window.DF || {});

  var KEYS = ['cat', 'store', 'signal', 'min', 'q', 'sort'];

  function parse(hash) {
    var raw = String(hash || '').replace(/^#/, '');
    var qIndex = raw.indexOf('?');
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var query = qIndex === -1 ? '' : raw.slice(qIndex + 1);
    var state = { route: 'list', productId: null, cat: '', store: '', signal: '', min: '', q: '', sort: 'score' };
    var m = /^\/p\/([A-Za-z0-9_-]+)\/?$/.exec(path);
    if (m) {
      state.route = 'product';
      state.productId = m[1];
    }
    query.split('&').forEach(function (pair) {
      if (!pair) return;
      var eq = pair.indexOf('=');
      var k = decodeURIComponent(eq === -1 ? pair : pair.slice(0, eq));
      var v = eq === -1 ? '' : decodeURIComponent(pair.slice(eq + 1).replace(/\+/g, ' '));
      if (KEYS.indexOf(k) !== -1) state[k] = v;
    });
    return state;
  }

  function build(state) {
    if (state.route === 'product' && state.productId) return '#/p/' + encodeURIComponent(state.productId);
    var parts = [];
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      var v = state[k];
      if (!v || (k === 'sort' && v === 'score')) continue;
      parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    }
    return '#/' + (parts.length ? '?' + parts.join('&') : '');
  }

  DF.router = { parse: parse, build: build, KEYS: KEYS };
})();
