/* Sort orders: a registry of comparators, so the select and the hash share one list. Default is score, which weighs
   discount against signal and store trust rather than trusting a list price on its own. Ties fall back to price so the
   order is stable between renders. */
(function () {
  var DF = (window.DF = window.DF || {});

  function saved(o) { return o.listPrice - o.price; }
  function byScore(a, b) { return b.score - a.score || a.price - b.price; }
  function byDiscount(a, b) { return DF.filter.discount(b) - DF.filter.discount(a) || a.price - b.price; }
  function byPrice(a, b) { return a.price - b.price || b.score - a.score; }
  function bySaved(a, b) { return saved(b) - saved(a) || b.score - a.score; }
  function byChecked(a, b) { return Date.parse(b.checkedAt) - Date.parse(a.checkedAt) || b.score - a.score; }
  function byName(a, b) {
    var x = a.product.name.toLowerCase(), y = b.product.name.toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  }

  var ORDERS = [
    { id: 'score', label: 'Deal score', cmp: byScore },
    { id: 'discount', label: 'Discount %', cmp: byDiscount },
    { id: 'price', label: 'Lowest price', cmp: byPrice },
    { id: 'saved', label: 'Most saved ($)', cmp: bySaved },
    { id: 'checked', label: 'Recently checked', cmp: byChecked },
    { id: 'name', label: 'A–Z', cmp: byName }
  ];

  function get(id) {
    for (var i = 0; i < ORDERS.length; i++) if (ORDERS[i].id === id) return ORDERS[i];
    return ORDERS[0];
  }

  function sort(offers, id) {
    return offers.slice().sort(get(id).cmp);
  }

  DF.sort = { ORDERS: ORDERS, get: get, sort: sort, saved: saved };
})();
