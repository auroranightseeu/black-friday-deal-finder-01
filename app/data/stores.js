/* The retailers this sheet covers. One entry per store an offer points at: the id joins to offers.storeId, domain is
   the store the link goes to, returns and priceMatch summarise the store's published policy in a few words. A store
   is listed here only once an offer from it exists, so no filter chip can count zero. */
(function () {
  var DF = (window.DF = window.DF || {});

  DF.stores = [
    { id: 'amazon', name: 'Amazon', domain: 'amazon.com', returns: '30 days', priceMatch: 'No' },
    { id: 'bestbuy', name: 'Best Buy', domain: 'bestbuy.com', returns: '15 days, 60 for members', priceMatch: 'Yes, select retailers' },
    { id: 'walmart', name: 'Walmart', domain: 'walmart.com', returns: '90 days', priceMatch: 'No' },
    { id: 'target', name: 'Target', domain: 'target.com', returns: '90 days', priceMatch: 'Yes, select retailers' },
    { id: 'uniqlo', name: 'Uniqlo', domain: 'uniqlo.com', returns: '30 days', priceMatch: 'No' },
    { id: 'coach', name: 'Coach', domain: 'coach.com', returns: '30 days', priceMatch: 'No' }
  ];
})();
