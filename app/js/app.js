/* The app: one state object, built once from the data files, re-rendered on every hash or input change. Enrichment
   (product, store, signal, evidence, score, search haystack) happens once; renders then filter, sort and join HTML. */
(function () {
  var DF = (window.DF = window.DF || {});
  var f = DF.fmt;

  var products = {};
  DF.products.forEach(function (p) { products[p.id] = p; });
  var stores = {};
  DF.stores.forEach(function (s) { stores[s.id] = s; });

  function enrich(raw) {
    var product = products[raw.productId];
    var store = stores[raw.storeId];
    if (!product || !store) return null;
    var offer = {
      id: raw.id, productId: raw.productId, storeId: raw.storeId,
      url: raw.url, price: raw.price, listPrice: raw.listPrice,
      median90: raw.median90, low90: raw.low90, low90Date: raw.low90Date,
      checkedAt: raw.checkedAt, sourceUrl: raw.sourceUrl,
      code: raw.code || '', terms: raw.terms || '', shipping: raw.shipping || '',
      product: product, store: store
    };
    offer.signal = DF.signals.classify(offer);
    offer.score = DF.signals.score(offer, offer.signal);
    offer.haystack = DF.search.haystack([product.brand, product.name, product.category, product.spec, store.name]);
    return offer;
  }

  var offers = DF.offers.map(enrich).filter(Boolean);
  var byProduct = {};
  offers.forEach(function (o) {
    (byProduct[o.productId] = byProduct[o.productId] || []).push(o);
  });

  var state = DF.router.parse(location.hash);
  var now = Date.now();

  var el = {
    stats: document.getElementById('stats'),
    chips: document.getElementById('chips'),
    grid: document.getElementById('grid'),
    count: document.getElementById('count'),
    sort: document.getElementById('sort'),
    q: document.getElementById('q'),
    view: document.getElementById('view'),
    detail: document.getElementById('detail')
  };

  function storeName(id) { return stores[id] ? stores[id].name : id; }

  function stats() {
    var newLows = offers.filter(function (o) { return o.signal.kind === DF.signals.NEW_LOW; }).length;
    return '<div class="stat"><b>' + offers.length + '</b><span>deal</span></div>' +
      '<div class="stat"><b>' + Object.keys(byProduct).length + '</b><span>produk</span></div>' +
      '<div class="stat"><b>' + DF.stores.length + '</b><span>toko</span></div>' +
      '<div class="stat"><b>' + newLows + '</b><span>new low</span></div>';
  }

  function syncSortOptions() {
    DF.sort.ORDERS.forEach(function (o) {
      var opt = el.sort.querySelector('option[value="' + o.id + '"]');
      if (!opt) {
        opt = document.createElement('option');
        opt.value = o.id;
        opt.textContent = o.label;
        el.sort.appendChild(opt);
      }
    });
    el.sort.value = DF.sort.get(state.sort).id;
  }

  function renderList() {
    var rows = DF.filter.apply(offers, state);
    var facets = DF.filter.facets(offers, state);
    var sorted = DF.sort.sort(rows, state.sort);
    el.chips.innerHTML = DF.render.chips(facets, state, storeName);
    el.count.textContent = rows.length + ' deal dari ' + offers.length;
    /* Mark the biggest discount (price against the store's own list price) among the rows on screen; the sort order
       is untouched, and a filtered list marks its own leader rather than one that is no longer visible. */
    var topId = null;
    var topOff = -1;
    rows.forEach(function (o) {
      var off = DF.filter.discount(o);
      if (off > topOff) { topOff = off; topId = o.id; }
    });
    el.grid.innerHTML = sorted.length
      ? sorted.map(function (o) { return DF.render.card(o, o.id === topId); }).join('')
      : DF.render.empty(state);
  }

  function renderProduct(id) {
    var product = products[id];
    var list = (byProduct[id] || []).slice();
    if (!product || !list.length) {
      el.detail.innerHTML = '<p class="note">Produk ini belum punya offer terverifikasi.</p><p><a href="#/">← Semua deal</a></p>';
      return;
    }
    el.detail.innerHTML = DF.render.detail(product, list, now);
  }

  function render() {
    el.stats.innerHTML = stats();
    var onProduct = state.route === 'product';
    document.body.setAttribute('data-view', onProduct ? 'product' : 'list');
    el.view.hidden = onProduct;
    el.detail.hidden = !onProduct;
    if (onProduct) renderProduct(state.productId);
    else renderList();
    el.q.value = state.q || '';
  }

  function commit(next, replace) {
    state = next;
    var hash = DF.router.build(state);
    if (replace) history.replaceState(null, '', hash || '#/');
    else if (location.hash !== hash) location.hash = hash;
    render();
  }

  function withFacet(dim, value) {
    var next = Object.assign({}, state);
    next[dim] = next[dim] === value ? '' : value;
    next.route = 'list';
    commit(next);
  }

  el.chips.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.chip') : null;
    if (btn) withFacet(btn.getAttribute('data-facet'), btn.getAttribute('data-value'));
  });

  el.sort.addEventListener('change', function () {
    var next = Object.assign({}, state, { sort: el.sort.value });
    commit(next);
  });

  var timer = null;
  el.q.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var next = Object.assign({}, state, { q: el.q.value.trim() });
      commit(next);
    }, 120);
  });

  el.view.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-reset]')) {
      commit({ route: 'list', productId: null, cat: '', store: '', signal: '', min: '', q: '', sort: state.sort });
    }
  });

  window.addEventListener('hashchange', function () {
    state = DF.router.parse(location.hash);
    if (el.q.value !== (state.q || '')) el.q.value = state.q || '';
    render();
  });

  syncSortOptions();
  if (!location.hash) history.replaceState(null, '', '#/');
  render();
})();
