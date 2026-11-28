/* Markup builders: the deal card, the filter chips, the store comparison table, the product detail page and the empty
   state. Each returns an HTML string; app.js assembles them into one innerHTML per render. No state is kept here. */
(function () {
  var DF = (window.DF = window.DF || {});
  var f = DF.fmt;
  var KINDS = DF.signals.KINDS;

  function monogram(product) {
    return '<span class="mono" aria-hidden="true">' + f.esc(product.monogram) + '</span>';
  }

  function card(o, top) {
    var d = DF.filter.discount(o);
    return '' +
      '<article class="card s-' + o.signal.kind + (top ? ' top' : '') + '">' +
        (top ? '<p class="topline"><b>Diskon terbesar</b> · dari harga list toko</p>' : '') +
        '<a class="card-head" href="#/p/' + f.esc(o.product.id) + '">' +
          monogram(o.product) +
          '<span class="card-id">' +
            '<span class="brand">' + f.esc(o.product.brand) + '</span>' +
            '<span class="pname">' + f.esc(o.product.name) + '</span>' +
          '</span>' +
        '</a>' +
        '<p class="spec">' + f.esc(o.product.spec) + '</p>' +
        '<div class="price">' +
          '<span class="was">' + (o.listPrice > o.price ? f.money(o.listPrice) : '') + '</span>' +
          '<span class="now">' + f.money(o.price) + '</span>' +
          (d > 0 ? '<span class="off">-' + d + '%</span>' : '') +
        '</div>' +
        '<p class="sig ' + o.signal.kind + '"><b>' + f.esc(o.signal.label) + '</b> · ' + f.esc(o.signal.short) + '</p>' +
        '<div class="card-foot">' +
          '<span class="store">' + f.esc(o.store.name) + '</span>' +
          '<span class="checked">Dicek ' + f.wib(o.checkedAt) + '</span>' +
        '</div>' +
        '<a class="go" href="' + f.esc(o.url) + '" target="_blank" rel="noopener noreferrer">Lihat di ' + f.esc(o.store.name) + '</a>' +
      '</article>';
  }

  function chip(dim, value, label, count, active) {
    var n = count == null ? '' : '<span class="n">' + count + '</span>';
    return '<button type="button" class="chip' + (active ? ' on' : '') + '" data-facet="' + f.esc(dim) + '" data-value="' + f.esc(value) + '"' +
      ' aria-pressed="' + (active ? 'true' : 'false') + '">' + f.esc(label) + n + '</button>';
  }

  function chips(facets, state, storeName) {
    var rows = [];
    var cats = facets.values.cat;
    if (cats.length) {
      rows.push('<div class="facet"><span class="flabel">Kategori</span>' + cats.map(function (c) {
        return chip('cat', c, c.replace('-', ' '), facets.cat[c], state.cat === c);
      }).join('') + '</div>');
    }
    rows.push('<div class="facet"><span class="flabel">Toko</span>' + facets.values.store.map(function (s) {
      return chip('store', s, storeName(s), facets.store[s], state.store === s);
    }).join('') + '</div>');
    rows.push('<div class="facet"><span class="flabel">Sinyal</span>' + KINDS.map(function (k) {
      return chip('signal', k, DF.signals.label(k), facets.signal[k], state.signal === k);
    }).join('') + '</div>');
    rows.push('<div class="facet"><span class="flabel">Diskon</span>' + facets.values.min.map(function (m) {
      return chip('min', m, '≥ ' + m + '%', facets.min[m], state.min === m);
    }).join('') + '</div>');
    return rows.join('');
  }

  function offerRow(o) {
    return '<tr>' +
      '<th scope="row">' + f.esc(o.store.name) + '</th>' +
      '<td class="num">' + f.money(o.price) + '</td>' +
      '<td class="num">' + f.money(o.listPrice) + '</td>' +
      '<td>' + f.esc(o.store.returns) + '</td>' +
      '<td>' + f.esc(o.store.priceMatch) + '</td>' +
      '<td><a href="' + f.esc(o.url) + '" target="_blank" rel="noopener noreferrer">Buka</a></td>' +
      '</tr>';
  }

  /* A tie is the common case when a second store simply matches the price; printing "a $0.00 difference"
     reads like a bug, so say the prices are the same instead. */
  function gapNote(gap) {
    if (gap === 0) return '<p class="note">Semua toko mencantumkan harga yang sama.</p>';
    return '<p class="note">Selisih ' + f.money(gap) + ' antara toko termurah dan termahal.</p>';
  }

  function detail(product, offers, now) {
    var byPrice = offers.slice().sort(function (a, b) { return a.price - b.price; });
    var best = byPrice[0];
    var d = DF.filter.discount(best);
    var others = offers.length - 1;
    var terms = byPrice.filter(function (o) { return o.code || o.terms; });
    return '' +
      '<nav class="crumbs"><a href="#/">← Semua deal</a></nav>' +
      '<header class="detail-head">' +
        '<div class="dtitle">' + monogram(product) + '<div><span class="brand">' + f.esc(product.brand) + '</span>' +
        '<h1>' + f.esc(product.name) + '</h1><p class="spec">' + f.esc(product.spec) + ' · ' + f.esc(product.category.replace('-', ' ')) + '</p></div></div>' +
        '<div class="dprice">' +
          '<span class="was">' + (best.listPrice > best.price ? f.money(best.listPrice) : '') + '</span>' +
          '<span class="now">' + f.money(best.price) + '</span>' +
          (d > 0 ? '<span class="off">-' + d + '%</span>' : '') +
          '<span class="from">termurah di ' + f.esc(best.store.name) + ' · dicek ' + f.wib(best.checkedAt) + '</span>' +
        '</div>' +
      '</header>' +
      '<div class="verdict">' +
        '<p class="sig ' + best.signal.kind + '"><b>' + f.esc(best.signal.label) + '</b> · ' + f.esc(best.signal.evidence) + '</p>' +
      '</div>' +
      '<h2>' + (offers.length === 1 ? 'Satu toko' : offers.length + ' toko') + '</h2>' +
      '<div class="tablewrap"><table class="cmp"><thead><tr><th scope="col">Toko</th><th scope="col">Harga</th>' +
        '<th scope="col">List</th><th scope="col">Retur</th><th scope="col">Price match</th><th scope="col">Link</th></tr></thead><tbody>' +
        byPrice.map(offerRow).join('') + '</tbody></table></div>' +
      (others > 0 ? gapNote(byPrice[others].price - best.price) : '') +
      (terms.length ? '<h2>Kode & syarat</h2><ul class="terms">' + terms.map(function (o) {
        return '<li><b>' + f.esc(o.store.name) + '</b> — ' + (o.code ? 'kode <code>' + f.esc(o.code) + '</code>. ' : '') + f.esc(o.terms || '') + '</li>';
      }).join('') + '</ul>' : '') +
      '<h2>Sumber</h2><ul class="src">' + byPrice.map(function (o) {
        return '<li><a href="' + f.esc(o.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + f.esc(o.store.name) + ' — halaman produk</a> · ' +
          'dicek ' + f.wib(o.checkedAt) + ' (' + f.ago(o.checkedAt, now) + ')</li>';
      }).join('') + '</ul>';
  }

  function empty(state) {
    return '<div class="empty"><p><b>Tidak ada deal yang cocok.</b> ' +
      (state.q ? 'Tidak ada hasil untuk “' + f.esc(state.q) + '”. ' : '') +
      'Coba longgarkan filter.</p><button type="button" class="reset" data-reset="1">Hapus semua filter</button></div>';
  }

  DF.render = { card: card, chips: chips, detail: detail, empty: empty, monogram: monogram };
})();
