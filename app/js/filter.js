/* Filters: predicates over the enriched offer list, plus facet counts computed with the other facets still applied so a
   chip never offers a combination that yields nothing. Category, store, signal and minimum discount are independent;
   search is one more predicate. */
(function () {
  var DF = (window.DF = window.DF || {});

  function discount(offer) {
    return DF.fmt.pct(offer.price, offer.listPrice);
  }

  var PREDICATES = {
    cat: function (o, v) { return o.product.category === v; },
    store: function (o, v) { return o.storeId === v; },
    signal: function (o, v) { return o.signal.kind === v; },
    min: function (o, v) { return discount(o) >= Number(v); },
    q: function (o, v) { return DF.search.matches(o.haystack, v); }
  };

  function apply(offers, state) {
    return offers.filter(function (o) {
      if (state.cat && !PREDICATES.cat(o, state.cat)) return false;
      if (state.store && !PREDICATES.store(o, state.store)) return false;
      if (state.signal && !PREDICATES.signal(o, state.signal)) return false;
      if (state.min && !PREDICATES.min(o, state.min)) return false;
      if (state.q && !PREDICATES.q(o, state.q)) return false;
      return true;
    });
  }

  /* Count each value of `dim` with every other active filter applied, so the number on a chip is the result count
     after choosing it. */
  function counts(offers, state, dim, values) {
    var out = {};
    for (var i = 0; i < values.length; i++) {
      var probe = { q: state.q, cat: state.cat, store: state.store, signal: state.signal, min: state.min };
      probe[dim] = values[i];
      out[values[i]] = apply(offers, probe).length;
    }
    return out;
  }

  function facets(offers, state) {
    var cats = [], stores = [], mins = ['10', '20', '30'];
    offers.forEach(function (o) {
      if (cats.indexOf(o.product.category) === -1) cats.push(o.product.category);
      if (stores.indexOf(o.storeId) === -1) stores.push(o.storeId);
    });
    cats.sort();
    return {
      cat: counts(offers, state, 'cat', cats),
      store: counts(offers, state, 'store', stores),
      signal: counts(offers, state, 'signal', DF.signals.KINDS),
      min: counts(offers, state, 'min', mins),
      values: { cat: cats, store: stores, signal: DF.signals.KINDS, min: mins }
    };
  }

  DF.filter = { apply: apply, facets: facets, counts: counts, discount: discount };
})();
