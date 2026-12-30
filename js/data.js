/* EazygoX mock-up — sample catalog + generated product art (no external images). */
(function (global) {
  'use strict';

  var COLOR_HEX = {
    black: '#1C1C1C', white: '#F5F5F5', silver: '#C0C0C0', gray: '#888888',
    grey: '#666666', red: '#E53935', blue: '#1E88E5', green: '#43A047',
    purple: '#8E24AA', pink: '#E91E63', gold: '#FFD700'
  };

  var CATEGORIES = [
    { name: 'Phones',   icon: 'phone' },
    { name: 'Tablets',  icon: 'tablet' },
    { name: 'Earbuds',  icon: 'headphones' },
    { name: 'Displays', icon: 'monitor' },
    { name: 'Laptops',  icon: 'laptop' }
  ];

  var PRODUCTS = [
    {
      id: 'p1', name: 'Nova X1 Pro 5G Smartphone 256GB', category: 'Phones',
      price: 699, originalPrice: 799, badge: 'SALE', rating: 4.5, reviews: 218,
      colors: ['Black', 'Silver', 'Blue'], stock: 24, tags: ['trending'],
      description: 'Flagship 5G smartphone with a 6.7" AMOLED 120Hz display, a 50MP triple camera system and all-day battery with 65W fast charging.',
      specs: [['Display', '6.7" AMOLED, 120Hz'], ['Chipset', 'Octa-core 3.2GHz'], ['Memory', '12GB RAM / 256GB'], ['Camera', '50MP + 12MP + 10MP'], ['Battery', '5,000 mAh, 65W'], ['Network', '5G / Wi-Fi 6E']]
    },
    {
      id: 'p2', name: 'Nova X1 Lite 128GB', category: 'Phones',
      price: 349, badge: 'NEW', rating: 4, reviews: 64,
      colors: ['Black', 'White', 'Green'], stock: 40, tags: ['new'],
      description: 'Slim and light everyday phone with a bright 6.5" display, 48MP camera and a battery that comfortably lasts two days.',
      specs: [['Display', '6.5" LCD, 90Hz'], ['Chipset', 'Octa-core 2.4GHz'], ['Memory', '6GB RAM / 128GB'], ['Camera', '48MP + 8MP'], ['Battery', '5,000 mAh, 33W'], ['Network', '5G / Wi-Fi 6']]
    },
    {
      id: 'p3', name: 'Pulse 8 Smartphone 128GB', category: 'Phones',
      price: 429, originalPrice: 479, rating: 4.5, reviews: 131,
      colors: ['Black', 'Purple'], stock: 18, tags: ['trending'],
      description: 'Performance-focused phone with a fast chipset, stereo speakers and a cool-running vapor chamber for long gaming sessions.',
      specs: [['Display', '6.6" OLED, 120Hz'], ['Chipset', 'Octa-core 2.8GHz'], ['Memory', '8GB RAM / 128GB'], ['Camera', '64MP + 8MP'], ['Battery', '4,800 mAh, 45W'], ['Network', '5G / Wi-Fi 6']]
    },
    {
      id: 'p4', name: 'Slate Pad 11 Wi-Fi 128GB', category: 'Tablets',
      price: 379, rating: 4.5, reviews: 97,
      colors: ['Silver', 'Gray'], stock: 15, tags: ['trending'],
      description: 'An 11" tablet with a crisp 2K display and quad speakers. Works with the Slate Pen and keyboard cover for study and work.',
      specs: [['Display', '11" 2K LCD, 90Hz'], ['Chipset', 'Octa-core 2.6GHz'], ['Memory', '6GB RAM / 128GB'], ['Camera', '13MP rear / 8MP front'], ['Battery', '8,400 mAh'], ['Network', 'Wi-Fi 6']]
    },
    {
      id: 'p5', name: 'Slate Pad Mini 8.3', category: 'Tablets',
      price: 299, badge: 'NEW', rating: 4, reviews: 41,
      colors: ['Gray', 'Blue', 'Pink'], stock: 30, tags: ['new'],
      description: 'Compact 8.3" tablet that fits in one hand. Great for reading, video calls and travel.',
      specs: [['Display', '8.3" LCD, 60Hz'], ['Chipset', 'Octa-core 2.2GHz'], ['Memory', '4GB RAM / 64GB'], ['Camera', '8MP rear / 5MP front'], ['Battery', '5,100 mAh'], ['Network', 'Wi-Fi 6']]
    },
    {
      id: 'p6', name: 'AirBeat Pro ANC Earbuds', category: 'Earbuds',
      price: 129, originalPrice: 169, badge: 'HOT', rating: 5, reviews: 412,
      colors: ['White', 'Black'], stock: 60, tags: ['trending'],
      description: 'True wireless earbuds with adaptive active noise cancellation, spatial audio and 30 hours of total playtime with the charging case.',
      specs: [['Drivers', '11mm dynamic'], ['Noise control', 'Adaptive ANC + transparency'], ['Battery', '8h + 22h case'], ['Charging', 'USB-C / wireless'], ['Water rating', 'IPX4'], ['Bluetooth', '5.3']]
    },
    {
      id: 'p7', name: 'AirBeat Lite Wireless Earbuds', category: 'Earbuds',
      price: 49, rating: 4, reviews: 289,
      colors: ['White', 'Black', 'Red'], stock: 120, tags: ['trending'],
      description: 'Light, comfortable earbuds with punchy sound and a low-latency game mode at a friendly price.',
      specs: [['Drivers', '10mm dynamic'], ['Noise control', 'Call noise reduction'], ['Battery', '6h + 18h case'], ['Charging', 'USB-C'], ['Water rating', 'IPX4'], ['Bluetooth', '5.2']]
    },
    {
      id: 'p8', name: 'BassCore Neckband Earphones', category: 'Earbuds',
      price: 39, badge: 'NEW', rating: 4, reviews: 76,
      colors: ['Black', 'Blue'], stock: 80, tags: ['new'],
      description: 'Magnetic neckband earphones with deep bass, 25-hour battery and quick charge: 10 minutes gives 3 hours.',
      specs: [['Drivers', '12mm bass boost'], ['Noise control', 'Passive isolation'], ['Battery', '25h'], ['Charging', 'USB-C fast charge'], ['Water rating', 'IPX5'], ['Bluetooth', '5.2']]
    },
    {
      id: 'p9', name: 'ViewMax 27" 4K IPS Monitor', category: 'Displays',
      price: 329, originalPrice: 399, badge: 'SALE', rating: 4.5, reviews: 154,
      colors: ['Black'], stock: 12, tags: ['trending'],
      description: 'A 27" 4K IPS monitor with 99% sRGB, USB-C 65W power delivery and a height-adjustable stand.',
      specs: [['Panel', '27" IPS, 3840x2160'], ['Refresh rate', '60Hz'], ['Color', '99% sRGB, HDR10'], ['Ports', 'HDMI x2, DP, USB-C 65W'], ['Stand', 'Height / tilt / pivot'], ['Warranty', '3 years']]
    },
    {
      id: 'p10', name: 'ViewMax 24" Full HD Monitor', category: 'Displays',
      price: 159, rating: 4, reviews: 203,
      colors: ['Black', 'White'], stock: 35, tags: ['trending'],
      description: 'Everyday 24" Full HD monitor with thin bezels, 75Hz refresh rate and eye-care flicker-free backlight.',
      specs: [['Panel', '24" IPS, 1920x1080'], ['Refresh rate', '75Hz'], ['Color', '99% sRGB'], ['Ports', 'HDMI, VGA'], ['Stand', 'Tilt'], ['Warranty', '2 years']]
    },
    {
      id: 'p11', name: 'ZenBook Air 14 Laptop i7 16GB', category: 'Laptops',
      price: 999, badge: 'NEW', rating: 4.5, reviews: 58,
      colors: ['Silver', 'Gray'], stock: 9, tags: ['new'],
      description: 'Ultra-light 14" laptop with a 2.8K OLED display, 16GB RAM and up to 14 hours of battery life.',
      specs: [['Display', '14" 2.8K OLED'], ['Processor', 'Intel Core i7, 12 cores'], ['Memory', '16GB LPDDR5'], ['Storage', '512GB NVMe SSD'], ['Battery', '75Wh, up to 14h'], ['Weight', '1.2 kg']]
    },
    {
      id: 'p12', name: 'ZenBook Go 15 Laptop i5 8GB', category: 'Laptops',
      price: 649, originalPrice: 729, rating: 4, reviews: 112,
      colors: ['Silver', 'Black'], stock: 21, tags: ['trending'],
      description: 'A 15.6" Full HD laptop for study and office work, with a full-size keyboard and fast SSD storage.',
      specs: [['Display', '15.6" FHD IPS'], ['Processor', 'Intel Core i5, 10 cores'], ['Memory', '8GB DDR4'], ['Storage', '256GB NVMe SSD'], ['Battery', '56Wh, up to 9h'], ['Weight', '1.7 kg']]
    }
  ];

  /* ---------- generated product art ---------- */

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function f(v) {
      var out = amt < 0 ? v * (1 + amt) : v + (255 - v) * amt;
      return Math.max(0, Math.min(255, Math.round(out)));
    }
    return '#' + [f(r), f(g), f(b)].map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }

  var seq = 0;

  function productArt(category, colorName, label) {
    var hex = COLOR_HEX[String(colorName || 'gray').toLowerCase()] || '#9e9e9e';
    var id = 'art' + (++seq);
    var dark = shade(hex, -0.3), light = shade(hex, 0.35), line = shade(hex, -0.45);
    var defs =
      '<defs>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + light + '"/><stop offset="1" stop-color="' + dark + '"/></linearGradient>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3445"/><stop offset=".55" stop-color="#EB0023"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient>' +
      '<radialGradient id="' + id + 'g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    var B = 'fill="url(#' + id + 'b)" stroke="' + line + '" stroke-width="2"';
    var S = 'fill="url(#' + id + 's)"';
    var body = '';

    switch (category) {
      case 'Phones':
        body =
          '<ellipse cx="200" cy="372" rx="95" ry="10" fill="url(#' + id + 'g)"/>' +
          '<rect x="130" y="40" width="140" height="320" rx="28" ' + B + '/>' +
          '<rect x="140" y="52" width="120" height="296" rx="20" ' + S + '/>' +
          '<rect x="180" y="60" width="40" height="10" rx="5" fill="#000" opacity=".6"/>' +
          '<circle cx="200" cy="200" r="38" fill="#fff" opacity=".1"/>' +
          '<rect x="156" y="270" width="88" height="10" rx="5" fill="#fff" opacity=".4"/>' +
          '<rect x="156" y="288" width="60" height="8" rx="4" fill="#fff" opacity=".22"/>';
        break;
      case 'Tablets':
        body =
          '<ellipse cx="200" cy="378" rx="115" ry="10" fill="url(#' + id + 'g)"/>' +
          '<rect x="80" y="55" width="240" height="315" rx="24" ' + B + '/>' +
          '<rect x="93" y="68" width="214" height="289" rx="13" ' + S + '/>' +
          '<circle cx="200" cy="62" r="3" fill="#000" opacity=".5"/>' +
          '<rect x="120" y="270" width="110" height="12" rx="6" fill="#fff" opacity=".4"/>' +
          '<rect x="120" y="292" width="76" height="9" rx="4.5" fill="#fff" opacity=".22"/>';
        break;
      case 'Earbuds':
        body =
          '<ellipse cx="200" cy="330" rx="115" ry="10" fill="url(#' + id + 'g)"/>' +
          '<rect x="108" y="210" width="184" height="112" rx="50" ' + B + '/>' +
          '<path d="M108 258 H292" stroke="' + line + '" stroke-width="2" fill="none"/>' +
          '<circle cx="200" cy="288" r="5" fill="#EB0023"/>' +
          '<rect x="148" y="150" width="14" height="62" rx="7" ' + B + '/>' +
          '<ellipse cx="155" cy="140" rx="28" ry="32" ' + B + '/>' +
          '<rect x="238" y="150" width="14" height="62" rx="7" ' + B + '/>' +
          '<ellipse cx="245" cy="140" rx="28" ry="32" ' + B + '/>';
        break;
      case 'Displays':
        body =
          '<ellipse cx="200" cy="340" rx="110" ry="10" fill="url(#' + id + 'g)"/>' +
          '<rect x="186" y="262" width="28" height="56" ' + B + '/>' +
          '<ellipse cx="200" cy="322" rx="78" ry="11" ' + B + '/>' +
          '<rect x="40" y="70" width="320" height="204" rx="12" ' + B + '/>' +
          '<rect x="52" y="82" width="296" height="180" rx="5" ' + S + '/>' +
          '<rect x="76" y="198" width="110" height="12" rx="6" fill="#fff" opacity=".4"/>' +
          '<rect x="76" y="220" width="70" height="9" rx="4.5" fill="#fff" opacity=".22"/>';
        break;
      case 'Laptops':
        body =
          '<ellipse cx="200" cy="300" rx="150" ry="10" fill="url(#' + id + 'g)"/>' +
          '<rect x="92" y="92" width="216" height="150" rx="10" ' + B + '/>' +
          '<rect x="102" y="102" width="196" height="130" rx="4" ' + S + '/>' +
          '<path d="M52 246 H348 L330 280 Q327 286 318 286 H82 Q73 286 70 280 Z" ' + B + '/>' +
          '<rect x="170" y="246" width="60" height="8" rx="4" fill="' + line + '" opacity=".5"/>' +
          '<rect x="116" y="190" width="90" height="11" rx="5.5" fill="#fff" opacity=".4"/>';
        break;
      default:
        body = '<rect x="120" y="120" width="160" height="160" rx="20" ' + B + '/>';
    }

    var safeLabel = String(label || (category + ' product image')).replace(/["<>&]/g, '');
    return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
      safeLabel + '">' + defs +
      '<circle cx="200" cy="205" r="150" fill="#fff" opacity=".75"/>' + body + '</svg>';
  }

  /* Product-line names already present in the catalog titles. */
  var BRAND_BY_ID = {
    p1: 'Nova', p2: 'Nova', p3: 'Pulse', p4: 'Slate', p5: 'Slate',
    p6: 'AirBeat', p7: 'AirBeat', p8: 'BassCore', p9: 'ViewMax', p10: 'ViewMax',
    p11: 'ZenBook', p12: 'ZenBook'
  };
  for (var bi = 0; bi < PRODUCTS.length; bi++) PRODUCTS[bi].brand = BRAND_BY_ID[PRODUCTS[bi].id] || '';

  global.EGX_DATA = {
    COLOR_HEX: COLOR_HEX,
    CATEGORIES: CATEGORIES,
    PRODUCTS: PRODUCTS,
    productArt: productArt,
    byId: function (id) {
      for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
      return null;
    }
  };
})(window);
