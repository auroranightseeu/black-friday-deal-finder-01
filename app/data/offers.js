/* Offers: one entry per price seen on a store's own product page. Prices are integer cents, so no rounding drifts.
   median90 / low90 / low90Date are the 90-day baseline read from a price-history source that covers that exact store
   and item; when no such baseline could be verified all three stay null and signals.js classes the offer as routine
   instead of pretending. checkedAt is the moment the price was actually on screen, in WIB (+07:00). url and sourceUrl
   are the store's product page for this item — never a search page, a homepage or a roundup. listPrice is the list
   price printed on that page; where the page printed none it repeats price, so the discount reads 0 instead of a
   figure no store showed. */
(function () {
  var DF = (window.DF = window.DF || {});

  DF.offers = [
    {
      id: 'o01', productId: 'p01', storeId: 'amazon',
      url: 'https://www.amazon.com/Sony-WH-1000XM6-Canceling-Headphones-Headphone/dp/B0FCGQRDFZ',
      price: 34800, listPrice: 45999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:05:00+07:00',
      sourceUrl: 'https://www.amazon.com/Sony-WH-1000XM6-Canceling-Headphones-Headphone/dp/B0FCGQRDFZ',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o05', productId: 'p05', storeId: 'amazon',
      url: 'https://www.amazon.com/Ring-Battery-Doorbell-Pro-Deep-Silver/dp/B0FPPWKMGK',
      price: 24999, listPrice: 24999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:10:00+07:00',
      sourceUrl: 'https://www.amazon.com/Ring-Battery-Doorbell-Pro-Deep-Silver/dp/B0FPPWKMGK',
      code: '', terms: 'Black Friday Deal', shipping: ''
    },
    {
      id: 'o07', productId: 'p07', storeId: 'amazon',
      url: 'https://www.amazon.com/Philips-Hue-Starter-Kit-SmartThings/dp/B0FMGKHCGH',
      price: 14949, listPrice: 25999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:13:00+07:00',
      sourceUrl: 'https://www.amazon.com/Philips-Hue-Starter-Kit-SmartThings/dp/B0FMGKHCGH',
      code: '', terms: 'Black Friday Deal', shipping: ''
    },
    {
      id: 'o03', productId: 'p03', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Bose-QuietComfort-Ultra-Headphones-II-Bluetooth-Over-Ear-Noise-Cancelling-Headphones-Black/16093316143',
      price: 36900, listPrice: 44900,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:22:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Bose-QuietComfort-Ultra-Headphones-II-Bluetooth-Over-Ear-Noise-Cancelling-Headphones-Black/16093316143',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o09', productId: 'p09', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Shark-Cordless-Stratos-with-Clean-Sense-IQ-Cordless-Vacuum-Ash-Purple-IZ862H/1760120390',
      price: 49999, listPrice: 49999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:31:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Shark-Cordless-Stratos-with-Clean-Sense-IQ-Cordless-Vacuum-Ash-Purple-IZ862H/1760120390',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o10', productId: 'p10', storeId: 'amazon',
      url: 'https://www.amazon.com/LEVOIT-Purifiers-VERIFIDE-Allergies-Core300S-P/dp/B0G19ZCNP9',
      price: 11999, listPrice: 14999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:36:00+07:00',
      sourceUrl: 'https://www.amazon.com/LEVOIT-Purifiers-VERIFIDE-Allergies-Core300S-P/dp/B0G19ZCNP9',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o11', productId: 'p11', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Bissell-Little-Green-Select-Portable-Carpet-Cleaner-3519/2386613080',
      price: 8499, listPrice: 12999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T15:41:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Bissell-Little-Green-Select-Portable-Carpet-Cleaner-3519/2386613080',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o14', productId: 'p14', storeId: 'amazon',
      url: 'https://www.amazon.com/vitamix-blender-professional-grade-container-black/dp/B008H4SLV6',
      price: 29995, listPrice: 49995,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T16:05:00+07:00',
      sourceUrl: 'https://www.amazon.com/vitamix-blender-professional-grade-container-black/dp/B008H4SLV6',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o13', productId: 'p13', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/KitchenAid-Artisan-Series-5-Quart-Tilt-Head-Stand-Mixer-Feather-Pink-KSM150PS/177651139',
      price: 34999, listPrice: 34999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T16:12:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/KitchenAid-Artisan-Series-5-Quart-Tilt-Head-Stand-Mixer-Feather-Pink-KSM150PS/177651139',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o15', productId: 'p15', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Nespresso-Vertuo-Next-Coffee-and-Espresso-Machine-Classic-Black-Single-Serve/21223972243',
      price: 17988, listPrice: 17988,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T16:20:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Nespresso-Vertuo-Next-Coffee-and-Espresso-Machine-Classic-Black-Single-Serve/21223972243',
      code: '', terms: 'Black Friday Deal', shipping: 'Free shipping'
    },
    {
      id: 'o16', productId: 'p16', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Levis-Men-s-501-Original-Fit-Jeans-Topanga-Canyon/331795070',
      price: 4999, listPrice: 4999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T16:38:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Levis-Men-s-501-Original-Fit-Jeans-Topanga-Canyon/331795070',
      code: '', terms: 'Size 34X34, Topanga Canyon wash', shipping: 'Free shipping'
    },
    {
      id: 'o17', productId: 'p17', storeId: 'amazon',
      url: 'https://www.amazon.com/adidas-Originals-Samba-Womens-Sneaker/dp/B0G4XF2L5P',
      price: 9913, listPrice: 9913,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T16:52:00+07:00',
      sourceUrl: 'https://www.amazon.com/adidas-Originals-Samba-Womens-Sneaker/dp/B0G4XF2L5P',
      code: '', terms: 'Cracked Metallic Gold, women US 6', shipping: ''
    },
    {
      id: 'o18', productId: 'p18', storeId: 'uniqlo',
      url: 'https://www.uniqlo.com/us/en/products/E470067-000/00?colorDisplayCode=02',
      price: 8990, listPrice: 8990,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T17:04:00+07:00',
      sourceUrl: 'https://www.uniqlo.com/us/en/products/E470067-000/00?colorDisplayCode=02',
      code: '', terms: 'Light Gray 02, men S — page shows "Available late Nov"', shipping: 'Free shipping over $99'
    },
    {
      id: 'o19', productId: 'p19', storeId: 'coach',
      url: 'https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4BAT.html',
      price: 47500, listPrice: 47500,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T17:06:00+07:00',
      sourceUrl: 'https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4BAT.html',
      code: '', terms: 'Natural grain leather / Brass / Ballet Pink', shipping: 'Free shipping on $75+'
    },
    {
      id: 'o20', productId: 'p20', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/LEGO-Botanicals-Orchid-Artificial-Fake-Indoor-Flowers-Building-Set-Home-Kitchen-Desk-Decoration-Adults-Ages-18-Unique-Birthday-Gift-Idea-10311/379658343',
      price: 3998, listPrice: 4999,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T17:22:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/LEGO-Botanicals-Orchid-Artificial-Fake-Indoor-Flowers-Building-Set-Home-Kitchen-Desk-Decoration-Adults-Ages-18-Unique-Birthday-Gift-Idea-10311/379658343',
      code: '', terms: 'Was $49.99, you save $10.01 — 608 pieces, set 10311', shipping: 'Free shipping'
    },
    {
      id: 'o21', productId: 'p21', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Barbie-Dreamhouse-Pool-Party-Doll-House-and-Playset-with-75-Pieces-45-in-Slide-Puppy-Elevator/2708077817',
      price: 24200, listPrice: 24200,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T17:31:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Barbie-Dreamhouse-Pool-Party-Doll-House-and-Playset-with-75-Pieces-45-in-Slide-Puppy-Elevator/2708077817',
      code: '', terms: 'Sold and shipped by Walmart — page showed no list price', shipping: 'Free shipping'
    },
    {
      id: 'o22', productId: 'p22', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Squishmallows-Official-16-Inch-Preet-Gold-Dragon-Plush-Ultrasoft-Stuffed-Animal-Toy/20352401738',
      price: 3499, listPrice: 3499,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T17:40:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Squishmallows-Official-16-Inch-Preet-Gold-Dragon-Plush-Ultrasoft-Stuffed-Animal-Toy/20352401738',
      code: '', terms: 'Preet the Gold Dragon, 16 in — page showed no list price', shipping: 'Free shipping'
    },
    {
      id: 'o26', productId: 'p26', storeId: 'amazon',
      url: 'https://www.amazon.com/PlayStation-DualSenseTM-Wireless-Controller-Gaming-Console/dp/B0FY6Y9WZT',
      price: 5400, listPrice: 7499,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T18:00:00+07:00',
      sourceUrl: 'https://www.amazon.com/PlayStation-DualSenseTM-Wireless-Controller-Gaming-Console/dp/B0FY6Y9WZT',
      code: '', terms: 'Midnight Black — Black Friday Deal, 28% off list', shipping: 'Free shipping'
    },
    {
      id: 'o29', productId: 'p29', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Apple-iPad-11-inch-A16-Wi-Fi-128GB-Silver/15483805722',
      price: 37900, listPrice: 44900,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T18:30:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Apple-iPad-11-inch-A16-Wi-Fi-128GB-Silver/15483805722',
      code: '', terms: 'Silver, 128 GB, Wi-Fi — was $449.00, sold and shipped by Walmart.com', shipping: 'Free shipping'
    },
    {
      id: 'o31', productId: 'p26', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Sony-PS5-DualSense-Wireless-Controller-Midnight-Black/18288610344',
      price: 5400, listPrice: 7499,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T18:51:00+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Sony-PS5-DualSense-Wireless-Controller-Midnight-Black/18288610344',
      code: '', terms: 'Midnight Black — was $74.99, sold and shipped by Walmart.com', shipping: 'Free shipping'
    },
    {
      id: 'o32', productId: 'p04', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/Sonos-Era-100-Wireless-Speaker-Black/3398012247',
      price: 17900, listPrice: 21900,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T23:00:38+07:00',
      sourceUrl: 'https://www.walmart.com/ip/Sonos-Era-100-Wireless-Speaker-Black/3398012247',
      code: '', terms: 'Black — was $219.00, you save $40.00, sold and shipped by Walmart.com', shipping: 'Free shipping'
    },
    {
      id: 'o33', productId: 'p02', storeId: 'walmart',
      url: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350',
      price: 14900, listPrice: 24900,
      median90: null, low90: null, low90Date: null,
      checkedAt: '2026-11-27T23:08:16+07:00',
      sourceUrl: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350',
      code: '', terms: 'Black Friday Deal — was $249.00, you save $100.00, sold and shipped by Walmart.com', shipping: 'Free shipping'
    }
  ];
})();
