/* Deal signals: the three classes a price can fall into and the sentence of numbers that justifies it, plus the score
   that decides the default order. A signal is read off the data (price, listPrice, median90, low90) and never set by
   hand; no baseline means routine with that stated, not a guessed "new low".
   Each signal carries two wordings of the same fact: `evidence` is the full sentence for the product page, `short` is
   the compact form the card prints. The card is one fixed line inside a ~294px column, so the full sentence there got
   clipped mid-word; `short` says the same thing in fewer characters instead of being truncated. */
(function () {
  var DF = (window.DF = window.DF || {});
  var f = DF.fmt;

  var NEW_LOW = 'new-low';
  var STRONG = 'strong';
  var ROUTINE = 'routine';

  var LABEL = {};
  LABEL[NEW_LOW] = 'New low';
  LABEL[STRONG] = 'Strong';
  LABEL[ROUTINE] = 'Routine';

  var hasBase = function (o) {
    return typeof o.median90 === 'number' && o.median90 > 0;
  };

  function classify(offer) {
    if (!hasBase(offer)) {
      return {
        kind: ROUTINE,
        label: LABEL[ROUTINE],
        evidence: 'No verified 90-day baseline for this store; ' + f.money(offer.price) + ' against a list price of ' + f.money(offer.listPrice),
        short: 'No verified 90-day baseline'
      };
    }
    var median = offer.median90;
    if (typeof offer.low90 === 'number' && offer.low90 > 0 && offer.price <= offer.low90) {
      return {
        kind: NEW_LOW,
        label: LABEL[NEW_LOW],
        evidence: f.money(offer.price) + ' vs 90-day median ' + f.money(median) +
          (offer.low90Date ? ' · lowest ' + f.money(offer.low90) + ' on ' + f.date(offer.low90Date) : ''),
        short: f.money(offer.price) + ' · 90-day low'
      };
    }
    if (offer.price <= median * 0.85) {
      return {
        kind: STRONG,
        label: LABEL[STRONG],
        evidence: f.money(offer.price) + ' vs 90-day median ' + f.money(median) + ' · ' +
          f.pct(offer.price, median) + '% under the usual price',
        short: f.money(offer.price) + ' · ' + f.pct(offer.price, median) + '% under usual'
      };
    }
    return {
      kind: ROUTINE,
      label: LABEL[ROUTINE],
      evidence: f.money(offer.price) + ' vs 90-day median ' + f.money(median) + ' · the price it usually runs',
      short: f.money(offer.price) + ' vs usual ' + f.money(median)
    };
  }

  var TRUST = { amazon: 0.9, bestbuy: 0.92, walmart: 0.8, target: 0.85, uniqlo: 0.8, coach: 0.78 };
  var WEIGHT = {};
  WEIGHT[NEW_LOW] = 1;
  WEIGHT[STRONG] = 0.6;
  WEIGHT[ROUTINE] = 0.15;

  function score(offer, signal) {
    var off = Math.min(1, f.pct(offer.price, offer.listPrice) / 60);
    var trust = TRUST[offer.storeId];
    if (typeof trust !== 'number') trust = 0.7;
    return Math.round((0.55 * off + 0.3 * WEIGHT[signal.kind] + 0.15 * trust) * 1000) / 1000;
  }

  DF.signals = {
    NEW_LOW: NEW_LOW,
    STRONG: STRONG,
    ROUTINE: ROUTINE,
    KINDS: [NEW_LOW, STRONG, ROUTINE],
    label: function (kind) { return LABEL[kind] || LABEL[ROUTINE]; },
    classify: classify,
    score: score
  };
})();
