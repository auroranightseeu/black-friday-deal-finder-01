/* Search: lower-case, strip punctuation, split on spaces, and expand a few shopper words to retail ones (tv ->
   television, headphones -> headphone, airpods -> earbuds). Every token must match somewhere in the haystack, so
   "sony noise" narrows instead of widening. Runs entirely on the loaded data, no network. */
(function () {
  var DF = (window.DF = window.DF || {});

  var SYNONYMS = {
    tv: ['television', 'oled'],
    television: ['tv', 'oled'],
    headphones: ['headphone', 'headset', 'over-ear'],
    headphone: ['headphones', 'headset'],
    earbuds: ['airpods', 'in-ear'],
    airpods: ['earbuds', 'in-ear'],
    vacuum: ['stick', 'cordless'],
    hoover: ['vacuum'],
    mixer: ['stand', 'kitchenaid'],
    cooker: ['instant', 'pot', 'pressure'],
    console: ['playstation', 'xbox', 'switch'],
    phone: ['iphone'],
    bag: ['shoulder', 'handbag'],
    jeans: ['denim', '501'],
    speaker: ['sonos', 'era'],
    thermostat: ['nest'],
    doorbell: ['ring'],
    purifier: ['levoit', 'hepa'],
    laptop: ['macbook', 'notebook'],
    tablet: ['ipad'],
    sneakers: ['shoes', 'samba']
  };

  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u2018\u2019']/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function base(query) {
    return normalize(query).split(' ').filter(Boolean);
  }

  function tokens(query) {
    var words = base(query);
    var out = [];
    for (var i = 0; i < words.length; i++) {
      out.push(words[i]);
      var alt = SYNONYMS[words[i]];
      if (alt) for (var j = 0; j < alt.length; j++) out.push(alt[j]);
    }
    return out;
  }

  /* haystack is built once per offer by app.js: brand, name, category, spec, store name.
     Each typed word is one requirement, satisfied by itself or by any of its synonyms; the
     synonyms are alternatives, never extra requirements. */
  function matches(haystack, query) {
    var want = base(query);
    if (!want.length) return true;
    for (var i = 0; i < want.length; i++) {
      var word = want[i];
      var found = haystack.indexOf(word) !== -1;
      if (!found) {
        var alt = SYNONYMS[word];
        if (alt) for (var j = 0; j < alt.length; j++) if (haystack.indexOf(alt[j]) !== -1) { found = true; break; }
      }
      if (!found) return false;
    }
    return true;
  }

  DF.search = { normalize: normalize, tokens: tokens, matches: matches, haystack: function (parts) { return normalize(parts.join(' ')); } };
})();
