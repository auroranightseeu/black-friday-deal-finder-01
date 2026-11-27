/* The 30 products in the sheet, keyed p01..p30 in the order the research list sets. brand and name are the retail
   name of the exact model; monogram is the two-letter mark drawn on the card in place of a photo; spec is the one-line
   descriptor under the name; category drives the category filter. An offer points here by productId. */
(function () {
  var DF = (window.DF = window.DF || {});

  DF.products = [
    { id: 'p01', brand: 'Sony', name: 'WH-1000XM6 Wireless Noise Canceling Headphones', category: 'audio', monogram: 'SO', spec: 'Over-ear · adaptive ANC · 30 h' },
    { id: 'p02', brand: 'Apple', name: 'AirPods Pro 3', category: 'audio', monogram: 'AP', spec: 'In-ear · ANC · USB-C case' },
    { id: 'p03', brand: 'Bose', name: 'QuietComfort Ultra Headphones (2nd Gen)', category: 'audio', monogram: 'BO', spec: 'Over-ear · immersive audio' },
    { id: 'p04', brand: 'Sonos', name: 'Era 100 Smart Speaker', category: 'audio', monogram: 'SN', spec: 'Wi-Fi speaker · stereo pair' },
    { id: 'p05', brand: 'Ring', name: 'Battery Doorbell Pro', category: 'smart-home', monogram: 'RG', spec: 'Video doorbell · 1536p · battery' },
    { id: 'p06', brand: 'Google', name: 'Nest Learning Thermostat (4th Gen)', category: 'smart-home', monogram: 'GO', spec: 'Smart thermostat · Matter' },
    { id: 'p07', brand: 'Philips Hue', name: 'Starter Kit, Bridge Pro + 3 A19 Bulbs + Button', category: 'smart-home', monogram: 'PH', spec: '3 A19 bulbs · Bridge Pro hub' },
    { id: 'p08', brand: 'Blink', name: 'Outdoor 4, 3-Camera System', category: 'smart-home', monogram: 'BL', spec: '3 cameras · 2-year battery' },
    { id: 'p09', brand: 'Shark', name: 'Cordless Stratos IZ862H Vacuum', category: 'home', monogram: 'SH', spec: 'Cordless stick · Clean Sense IQ' },
    { id: 'p10', brand: 'Levoit', name: 'Core 300S-P Air Purifier', category: 'home', monogram: 'LV', spec: 'HEPA · 1073 ft² · auto mode' },
    { id: 'p11', brand: 'Bissell', name: 'Little Green Select Portable Cleaner 3519', category: 'home', monogram: 'BS', spec: 'Portable extractor · spot cleaner' },
    { id: 'p12', brand: 'Instant Pot', name: 'Duo Plus 6 qt Pressure Cooker', category: 'kitchen', monogram: 'IP', spec: '6 qt · 9-in-1 · sous vide' },
    { id: 'p13', brand: 'KitchenAid', name: 'Artisan Series 5 qt Stand Mixer', category: 'kitchen', monogram: 'KA', spec: '5 qt · 10 speeds · tilt head' },
    { id: 'p14', brand: 'Vitamix', name: '5200 Blender', category: 'kitchen', monogram: 'VM', spec: '64 oz · 2 hp · variable speed' },
    { id: 'p15', brand: 'Nespresso', name: 'Vertuo Next Coffee & Espresso Machine', category: 'kitchen', monogram: 'NS', spec: 'Capsule · 5 cup sizes' },
    { id: 'p16', brand: "Levi's", name: '501 Original Fit Jeans', category: 'fashion', monogram: 'LE', spec: 'Straight leg · button fly' },
    { id: 'p17', brand: 'Adidas', name: 'Samba OG Shoes, Cracked Metallic Gold (Women US 6)', category: 'fashion', monogram: 'AD', spec: 'Leather upper · gum sole' },
    { id: 'p18', brand: 'Uniqlo', name: 'Unisex Ultra Light Down Jacket', category: 'fashion', monogram: 'UQ', spec: 'Packable · 750 fill power' },
    { id: 'p19', brand: 'Coach', name: 'Tabby Shoulder Bag 26', category: 'fashion', monogram: 'CO', spec: 'Polished pebble leather' },
    { id: 'p20', brand: 'LEGO', name: 'Icons Orchid 10311', category: 'toys', monogram: 'LG', spec: '608 pieces · build-and-display' },
    { id: 'p21', brand: 'Barbie', name: 'Dreamhouse Pool Party Doll House, 45 in', category: 'toys', monogram: 'BB', spec: '3 storeys · 75+ pieces' },
    { id: 'p22', brand: 'Squishmallows', name: '16-inch Plush, Preet the Gold Dragon', category: 'toys', monogram: 'SQ', spec: '16 in · soft plush' },
    { id: 'p23', brand: 'Sony', name: 'PlayStation 5 Slim (Disc Drive)', category: 'gaming', monogram: 'PS', spec: '1 TB · 4K · disc drive' },
    { id: 'p24', brand: 'Xbox', name: 'Series X 1 TB', category: 'gaming', monogram: 'XB', spec: '1 TB · 4K · 120 fps' },
    { id: 'p25', brand: 'Nintendo', name: 'Switch 2', category: 'gaming', monogram: 'NT', spec: 'Hybrid console · 256 GB' },
    { id: 'p26', brand: 'Sony', name: 'DualSense Wireless Controller', category: 'gaming', monogram: 'DS', spec: 'Haptic triggers · USB-C' },
    { id: 'p27', brand: 'Apple', name: 'MacBook Air 13-inch (M4)', category: 'laptop', monogram: 'MB', spec: '13.6 in · M4 · 16 GB' },
    { id: 'p28', brand: 'ASUS', name: 'ROG Zephyrus G14', category: 'laptop', monogram: 'AS', spec: '14 in OLED · RTX graphics' },
    { id: 'p29', brand: 'Apple', name: 'iPad 11-inch, A16, Wi-Fi, 128 GB (Silver)', category: 'laptop', monogram: 'PD', spec: '11 in · A16 · 128 GB' },
    { id: 'p30', brand: 'LG', name: '55-inch C5 OLED evo', category: 'tv', monogram: 'LG', spec: '4K OLED · 144 Hz · webOS' }
  ];
})();
