/* EazygoX HTML5 mock-up — shared behaviour + page logic (no build step, works from file://) */
(function () {
  'use strict';

  var D = window.EGX_DATA;
  var PRODUCTS = D.PRODUCTS, CATEGORIES = D.CATEGORIES;

  /* ---------------------------------------------------------------- helpers */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return '$' + Number(n).toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  var mem = {};
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }
      catch (e) { return k in mem ? mem[k] : d; }
    },
    set: function (k, v) {
      mem[k] = v;
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: keep in memory */ }
    }
  };

  var PATHS = {
    search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    heartO: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
    menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    arrow: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
    back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    chat: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z',
    filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
    star: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    send: 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    phone: 'M17 1.01 7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z',
    tablet: 'M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 1.99-.9 1.99-2L23 6c0-1.1-.9-2-2-2zm0 14H3V6h18v12z',
    headphones: 'M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z',
    monitor: 'M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z',
    laptop: 'M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + PATHS[name] + '"/></svg>';
  }

  function stars(rating) {
    var out = '<span class="stars" aria-label="' + rating + ' out of 5">';
    for (var i = 1; i <= 5; i++) out += icon('star', rating >= i - 0.25 ? 'on' : '');
    return out + '</span>';
  }

  /* ------------------------------------------------------------------ state */
  var cart = store.get('egx_cart', null);
  var wish = store.get('egx_wish', null);
  if (!store.get('egx_seeded', false)) {          // seed a few demo items on first visit
    cart = [{ id: 'p1', color: 'Black', qty: 1 }, { id: 'p6', color: 'White', qty: 2 }];
    wish = ['p9', 'p4'];
    store.set('egx_cart', cart); store.set('egx_wish', wish); store.set('egx_seeded', true);
  }
  cart = cart || []; wish = wish || [];
  var user = store.get('egx_user', null);

  function saveCart() { store.set('egx_cart', cart); updateBadges(); }
  function cartCount() { return cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function addToCart(id, color, qty) {
    qty = qty || 1;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id && cart[i].color === color) { cart[i].qty = Math.min(cart[i].qty + qty, 10); saveCart(); return; }
    }
    cart.push({ id: id, color: color, qty: qty }); saveCart();
  }
  function isWished(id) { return wish.indexOf(id) > -1; }
  function toggleWish(id) {
    var i = wish.indexOf(id);
    if (i > -1) wish.splice(i, 1); else wish.push(id);
    store.set('egx_wish', wish); updateBadges();
    $$('.wish-btn[data-wish="' + id + '"]').forEach(function (b) {
      b.classList.toggle('on', isWished(id));
      b.innerHTML = icon(isWished(id) ? 'heart' : 'heartO');
    });
    return isWished(id);
  }
  function updateBadges() {
    $$('[data-cart-count]').forEach(function (b) { b.textContent = cartCount(); b.hidden = cartCount() === 0; });
    $$('[data-wish-count]').forEach(function (b) { b.textContent = wish.length; b.hidden = wish.length === 0; });
  }

  function totals(shipOverride) {
    var sub = cart.reduce(function (s, i) { var p = D.byId(i.id); return s + (p ? p.price * i.qty : 0); }, 0);
    var coupon = store.get('egx_coupon', null);
    var disc = coupon === 'EAZY10' ? sub * 0.1 : 0;
    var ship = shipOverride !== undefined ? shipOverride : (sub - disc >= 50 || sub === 0 ? 0 : 4.99);
    return { sub: sub, disc: disc, ship: ship, total: sub - disc + ship, coupon: disc > 0 ? coupon : null };
  }

  /* --------------------------------------------------------- shared chrome */
  function navActive(href) {
    var f = qs('filter'), page = document.body.getAttribute('data-page');
    if (href === 'shop.html') return page === 'shop' && !f;
    if (href === 'shop.html?filter=new') return page === 'shop' && f === 'new';
    if (href === 'shop.html?filter=sale') return page === 'shop' && f === 'sale';
    return false;
  }
  function initials(u) { return (u.name || u.email || '?').split(/[ @.]/).filter(Boolean).slice(0, 2).map(function (s) { return s[0].toUpperCase(); }).join(''); }

  function renderChrome() {
    var links = [['Shop', 'shop.html'], ['New Arrivals', 'shop.html?filter=new'], ['Sale', 'shop.html?filter=sale']];
    var linkHTML = links.map(function (l) { return '<a href="' + l[1] + '"' + (navActive(l[1]) ? ' class="active"' : '') + '>' + l[0] + '</a>'; }).join('');

    var userHTML = user
      ? '<div class="nav-user"><button class="icon-btn" data-user-toggle aria-label="Account menu"><span class="avatar">' + esc(initials(user)) + '</span></button>' +
        '<div class="user-menu" hidden><div class="who"><b>' + esc(user.name) + '</b><span>' + esc(user.email) + '</span></div><hr>' +
        '<a href="wishlist.html">Wishlist</a><a href="cart.html">My Cart</a><hr><button data-signout style="color:var(--red)">Sign Out</button></div></div>'
      : '<div class="nav-auth"><button class="btn btn-ghost" data-auth="login">Sign In</button><button class="btn btn-white" data-auth="register">Register</button></div>';

    var searchForm = function (id) {
      return '<form class="nav-search" data-search-form role="search">' + icon('search') +
        '<input type="search" name="q" placeholder="Search…" aria-label="Search products"' + (id ? ' id="' + id + '"' : '') + '></form>';
    };

    $('#site-header').innerHTML =
      '<div class="mockup-note">HTML5 mock-up — sample data only, nothing is sent or stored on a server.</div>' +
      '<header class="nav"><div class="container"><div class="nav-inner">' +
      '<a class="logo" href="index.html"><span class="logo-mark">X</span>EAZYGOX</a>' +
      '<nav class="nav-links" aria-label="Main">' + linkHTML + '</nav>' + searchForm() +
      '<div class="nav-actions">' +
      '<button class="icon-btn nav-search-toggle" data-toggle-search aria-label="Search">' + icon('search') + '</button>' +
      '<a class="icon-btn" href="wishlist.html" aria-label="Wishlist">' + icon('heart') + '<span class="badge" data-wish-count hidden>0</span></a>' +
      '<a class="icon-btn" href="cart.html" aria-label="Cart">' + icon('cart') + '<span class="badge dark" data-cart-count hidden>0</span></a>' +
      userHTML +
      '<button class="icon-btn nav-burger" data-open-drawer aria-label="Open menu">' + icon('menu') + '</button>' +
      '</div></div>' +
      '<div class="nav-mobile-search" id="m-search">' + searchForm() + '</div>' +
      '</div></header>';

    var drawerLinks = links.map(function (l) { return '<a class="d-link" href="' + l[1] + '">' + l[0] + '</a>'; }).join('');
    var drawerUser = user
      ? '<a class="d-link" href="wishlist.html">Wishlist</a><a class="d-link" href="cart.html">Cart</a><hr><a class="d-link" href="#" data-signout style="color:#FF6B6B">Sign Out</a>'
      : '<div class="d-actions"><button class="btn btn-primary btn-block" data-auth="login">Sign In</button><button class="btn btn-outline btn-block" data-auth="register">Create Account</button></div>';

    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="scrim" data-close-drawer></div>' +
      '<aside class="drawer" aria-label="Menu"><div class="drawer-head"><span>MENU</span><button class="icon-btn" data-close-drawer aria-label="Close menu">' + icon('close') + '</button></div>' +
      drawerLinks + '<hr>' + drawerUser + '</aside>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

    function fl(title, items) {
      return '<div><h5>' + title + '</h5><ul>' + items.map(function (t) { return '<li><a href="#">' + t + '</a></li>'; }).join('') + '</ul></div>';
    }
    $('#site-footer').innerHTML =
      '<footer class="footer"><div class="container"><div class="footer-grid">' +
      '<div class="brand"><a class="logo" href="index.html"><span class="logo-mark">X</span>EAZYGOX</a>' +
      '<p class="about">The power of extra, simplified. Premium tech products designed for the modern lifestyle.</p>' +
      '<div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Twitter">t</a><a href="#" aria-label="Instagram">in</a><a href="#" aria-label="YouTube">▶</a></div></div>' +
      fl('Shop', ['Phones', 'Tablets', 'Earbuds', 'Displays', 'New Arrivals', 'Sale']) +
      fl('Support', ['Help Center', 'Track Order', 'Returns', 'Warranty', 'Contact Us']) +
      fl('Company', ['About Us', 'Careers', 'Press', 'Blog']) +
      '<div><h5>Contact</h5><ul><li>support@eazygox.com</li><li>1-800-EAZYGOX</li><li>Mon–Fri 9AM–6PM</li></ul></div>' +
      '</div><div class="footer-bottom"><span>© 2025 EazygoX. All rights reserved.</span>' +
      '<nav><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookie Policy</a></nav></div></div></footer>';

    renderAuthModal();
    renderChat();
    var toast = document.createElement('div');
    toast.className = 'toast'; toast.id = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    updateBadges();
  }

  var toastTimer;
  function showToast(msg) {
    var t = $('#toast'); if (!t) return;
    t.innerHTML = icon('check') + '<span>' + esc(msg) + '</span>';
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ----------------------------------------------------------- auth modal */
  function renderAuthModal() {
    var m = document.createElement('div');
    m.className = 'modal'; m.id = 'auth-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Sign in or register');
    m.innerHTML =
      '<div class="modal-box"><button class="modal-close" data-close-modal aria-label="Close">' + icon('close') + '</button>' +
      '<h2 id="auth-title">Welcome back</h2><p class="lead" id="auth-lead">Sign in to track orders and save your wishlist.</p>' +
      '<div class="seg"><button data-auth-tab="login" class="on">Sign In</button><button data-auth-tab="register">Register</button></div>' +
      '<form id="auth-form" novalidate>' +
      '<div class="fld" data-only="register"><label for="a-name">Full name</label><input id="a-name" name="name" autocomplete="name"></div>' +
      '<div class="fld"><label for="a-email">Email address</label><input id="a-email" name="email" type="email" required autocomplete="email"></div>' +
      '<div class="fld"><label for="a-pass">Password</label><input id="a-pass" name="password" type="password" required minlength="6" autocomplete="current-password"></div>' +
      '<button class="btn btn-primary btn-block btn-lg" type="submit" id="auth-submit">Sign In</button>' +
      '<div class="or">or</div><button type="button" class="g-btn" data-fake-google><b style="color:#4285F4">G</b> Continue with Google</button>' +
      '</form></div>';
    document.body.appendChild(m);
  }
  var authMode = 'login';
  function setAuthMode(mode) {
    authMode = mode;
    $$('[data-auth-tab]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-auth-tab') === mode); });
    $$('#auth-form [data-only="register"]').forEach(function (f) { f.hidden = mode !== 'register'; });
    $('#auth-title').textContent = mode === 'login' ? 'Welcome back' : 'Create account';
    $('#auth-lead').textContent = mode === 'login' ? 'Sign in to track orders and save your wishlist.' : 'Join EazygoX for faster checkout and exclusive deals.';
    $('#auth-submit').textContent = mode === 'login' ? 'Sign In' : 'Create Account';
  }
  function openAuth(mode) { setAuthMode(mode || 'login'); $('#auth-modal').classList.add('open'); closeDrawer(); setTimeout(function () { var f = $('#a-email'); if (f) f.focus(); }, 30); }
  function closeModal() { $('#auth-modal').classList.remove('open'); }
  function signIn(name, email) {
    user = { name: name || email.split('@')[0], email: email };
    store.set('egx_user', user); closeModal(); showToast('Signed in as ' + user.name);
    setTimeout(function () { location.reload(); }, 600);
  }
  function signOut() { store.set('egx_user', null); user = null; location.reload(); }

  /* ----------------------------------------------------------- mobile drawer */
  function openDrawer() { $('.drawer').classList.add('open'); $('.scrim').classList.add('open'); }
  function closeDrawer() { var d = $('.drawer'), s = $('.scrim'); if (d) d.classList.remove('open'); if (s) s.classList.remove('open'); }

  /* --------------------------------------------------------- product card */
  function productCard(p, color) {
    color = color || p.colors[0];
    var sw = p.colors.length > 1 ? '<div class="swatches" role="group" aria-label="Colors">' + p.colors.map(function (c) {
      return '<button class="swatch' + (c === color ? ' on' : '') + (c.toLowerCase() === 'white' ? ' white' : '') + '" data-swatch="' + esc(c) +
        '" title="' + esc(c) + '" aria-label="' + esc(c) + '" style="background:' + (D.COLOR_HEX[c.toLowerCase()] || '#aaa') + '"></button>';
    }).join('') + '</div>' : '';
    return '<article class="card pcard hoverable" data-id="' + p.id + '" data-color="' + esc(color) + '">' +
      (p.badge ? '<span class="tag ' + p.badge + '">' + p.badge + '</span>' : '') +
      '<button class="wish-btn' + (isWished(p.id) ? ' on' : '') + '" data-wish="' + p.id + '" aria-label="Toggle wishlist">' + icon(isWished(p.id) ? 'heart' : 'heartO') + '</button>' +
      '<a class="pimg" href="product.html?id=' + p.id + '" aria-label="' + esc(p.name) + '">' + D.productArt(p.category, color) + '</a>' +
      '<div class="pbody"><a class="pname" href="product.html?id=' + p.id + '">' + esc(p.name) + '</a>' +
      '<div class="rating">' + stars(p.rating) + '<span>(' + p.reviews + ')</span></div>' + sw +
      '<div class="price-row"><span class="price">' + money(p.price) + '</span>' + (p.originalPrice ? '<span class="old">' + money(p.originalPrice) + '</span>' : '') + '</div>' +
      '<button class="btn btn-primary btn-sm btn-block" data-add="' + p.id + '">' + icon('cart') + ' Add to Cart</button></div></article>';
  }
  function fillGrid(el, list, color) {
    el.innerHTML = list.map(function (p) {
      var c = color && color !== 'all' && p.colors.some(function (x) { return x.toLowerCase() === color.toLowerCase(); })
        ? p.colors.filter(function (x) { return x.toLowerCase() === color.toLowerCase(); })[0] : undefined;
      return productCard(p, c);
    }).join('');
  }

  /* ------------------------------------------------------------------ pages */
  var pages = {};

  pages.home = function () {
    var SLIDES = [
      { title: 'Nova X1 Pro 5G', sub: 'Flagship power. Everyday price.', cap: 'Save up to $100 for a limited time', cta: 'Shop Phones', href: 'shop.html?category=Phones', cat: 'Phones', color: 'Black' },
      { title: 'AirBeat Pro ANC', sub: 'Silence the world around you', cap: 'Adaptive noise cancelling · 30h playtime', cta: 'Shop Earbuds', href: 'shop.html?category=Earbuds', cat: 'Earbuds', color: 'White' },
      { title: 'ViewMax 4K Display', sub: 'See every detail', cap: '27" IPS · USB-C 65W · 3-year warranty', cta: 'Shop Displays', href: 'shop.html?category=Displays', cat: 'Displays', color: 'Black' }
    ];
    var hero = $('#hero');
    hero.innerHTML = SLIDES.map(function (s, i) {
      return '<div class="hero-slide' + (i === 0 ? ' active' : '') + '"><div class="container"><div class="hero-copy"><h1>' + s.title + '</h1><p class="sub">' + s.sub +
        '</p><p class="cap">' + s.cap + '</p><a class="btn btn-white btn-lg" href="' + s.href + '">' + s.cta + ' ' + icon('arrow') + '</a></div>' +
        '<div class="hero-art">' + D.productArt(s.cat, s.color) + '</div></div></div>';
    }).join('') +
      '<button class="hero-nav prev" aria-label="Previous slide">' + icon('back') + '</button><button class="hero-nav next" aria-label="Next slide">' + icon('arrow') + '</button>' +
      '<div class="hero-dots">' + SLIDES.map(function (s, i) { return '<button aria-label="Slide ' + (i + 1) + '"' + (i === 0 ? ' class="active"' : '') + '></button>'; }).join('') + '</div>';

    var cur = 0, timer;
    function go(n) {
      cur = (n + SLIDES.length) % SLIDES.length;
      $$('.hero-slide', hero).forEach(function (el, i) { el.classList.toggle('active', i === cur); });
      $$('.hero-dots button', hero).forEach(function (el, i) { el.classList.toggle('active', i === cur); });
    }
    function play() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 5000); }
    $('.hero-nav.prev', hero).addEventListener('click', function () { go(cur - 1); play(); });
    $('.hero-nav.next', hero).addEventListener('click', function () { go(cur + 1); play(); });
    $$('.hero-dots button', hero).forEach(function (b, i) { b.addEventListener('click', function () { go(i); play(); }); });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', play);
    play();

    $('#catbar').innerHTML = CATEGORIES.map(function (c) {
      return '<a class="cat-item" href="shop.html?category=' + c.name + '">' + icon(c.icon) + '<span>' + c.name + '</span></a>';
    }).join('');
    fillGrid($('#trending'), PRODUCTS.filter(function (p) { return p.tags.indexOf('trending') > -1; }).slice(0, 8));
    fillGrid($('#new-arrivals'), PRODUCTS.filter(function (p) { return p.tags.indexOf('new') > -1; }));
  };

  pages.shop = function () {
    var f = qs('filter') || '';
    var s = { q: qs('q') || '', category: CATEGORIES.some(function (c) { return c.name === qs('category'); }) ? qs('category') : 'All', color: 'all', sort: 'default' };
    var title = f === 'new' ? 'New Arrivals' : f === 'sale' ? 'Sale' : 'Shop';
    $('#shop-title').textContent = title;
    document.title = 'EazygoX — ' + title;
    $('#shop-q').value = s.q;

    function opts(list, val) { return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
    function controls() {
      return '<div class="field"><label>Category</label><select data-f="category">' + opts([['All', 'All']].concat(CATEGORIES.map(function (c) { return [c.name, c.name]; })), s.category) + '</select></div>' +
        '<div class="field"><label>Color</label><select data-f="color"></select></div>' +
        '<div class="field"><label>Sort by</label><select data-f="sort">' +
        opts([['default', 'Default'], ['price-asc', 'Price: Low to High'], ['price-desc', 'Price: High to Low'], ['name-asc', 'Name: A–Z']], s.sort) + '</select></div>';
    }
    $('#filters-desktop').innerHTML = controls();
    $('#filters-mobile').innerHTML = controls() + '<button class="btn btn-outline" data-reset>Reset filters</button>';
    $('#chips').innerHTML = [{ name: 'All' }].concat(CATEGORIES).map(function (c) {
      return '<button class="chip" data-chip="' + c.name + '">' + c.name + '</button>';
    }).join('');

    function matchesBase(p) {
      if (f === 'new' && p.tags.indexOf('new') < 0) return false;
      if (f === 'sale' && !p.originalPrice) return false;
      return true;
    }
    function render() {
      // color options depend on current category
      var inCat = PRODUCTS.filter(function (p) { return matchesBase(p) && (s.category === 'All' || p.category === s.category); });
      var colors = [];
      inCat.forEach(function (p) { p.colors.forEach(function (c) { if (colors.indexOf(c) < 0) colors.push(c); }); });
      colors.sort();
      if (s.color !== 'all' && colors.indexOf(s.color) < 0) s.color = 'all';
      $$('select[data-f="color"]').forEach(function (sel) {
        sel.innerHTML = opts([['all', 'All Colors']].concat(colors.map(function (c) { return [c, c]; })), s.color);
      });
      $$('select[data-f="category"]').forEach(function (sel) { sel.value = s.category; });
      $$('select[data-f="sort"]').forEach(function (sel) { sel.value = s.sort; });
      $$('[data-chip]').forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-chip') === s.category); });

      var q = s.q.trim().toLowerCase();
      var list = inCat.filter(function (p) {
        return (!q || p.name.toLowerCase().indexOf(q) > -1) &&
          (s.color === 'all' || p.colors.some(function (c) { return c === s.color; }));
      });
      if (s.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
      if (s.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
      if (s.sort === 'name-asc') list.sort(function (a, b) { return a.name.localeCompare(b.name); });

      $('#shop-count').textContent = list.length + ' product' + (list.length === 1 ? '' : 's') + ' found';
      var grid = $('#shop-grid'), empty = $('#shop-empty');
      grid.hidden = list.length === 0; empty.hidden = list.length !== 0;
      fillGrid(grid, list, s.color);
    }

    document.addEventListener('change', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-f');
      if (!k) return;
      s[k] = e.target.value;
      if (k === 'category') s.color = 'all';
      render();
    });
    $('#shop-q').addEventListener('input', function (e) { s.q = e.target.value; render(); });
    $('#shop-search-form').addEventListener('submit', function (e) { e.preventDefault(); });
    document.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-chip]');
      if (chip) { s.category = chip.getAttribute('data-chip'); s.color = 'all'; render(); }
      if (e.target.closest('[data-reset]')) { s.q = ''; s.category = 'All'; s.color = 'all'; s.sort = 'default'; $('#shop-q').value = ''; render(); }
      var tg = e.target.closest('[data-toggle-filters]');
      if (tg) { setFiltersOpen($('#filters-mobile').hidden); }
      if (e.target.id === 'filter-scrim') setFiltersOpen(false);
    });
    function setFiltersOpen(open) {
      var fm = $('#filters-mobile');
      var scr = $('#filter-scrim');
      if (fm) fm.hidden = !open;
      if (scr) { scr.hidden = !open; scr.classList.toggle('open', open); }
      var tg = $('.filter-toggle');
      if (tg) tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    setFiltersOpen(false);
    render();
  };

  pages.product = function () {
    var p = D.byId(qs('id') || 'p1') || PRODUCTS[0];
    document.title = 'EazygoX — ' + p.name;
    var color = p.colors[0], qty = 1;

    function render() {
      var save = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
      var lowStock = p.stock <= 12;
      $('#pd').innerHTML =
        '<div class="gallery"><div class="main" id="pd-main">' + D.productArt(p.category, color) + '</div>' +
        '<div class="thumbs">' + p.colors.map(function (c) {
          return '<button class="thumb' + (c === color ? ' on' : '') + '" data-pd-color="' + esc(c) + '" aria-label="' + esc(c) + '">' + D.productArt(p.category, c) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="pd-info"><span class="cat">' + p.category + '</span><h1>' + esc(p.name) + '</h1>' +
        '<div class="rating">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' · ' + p.reviews + ' reviews</span></div>' +
        '<div class="pd-price"><span class="price">' + money(p.price) + '</span>' +
        (p.originalPrice ? '<span class="old">' + money(p.originalPrice) + '</span><span class="save">Save ' + save + '%</span>' : '') + '</div>' +
        '<p class="pd-desc">' + esc(p.description) + '</p>' +
        '<div class="opt-label">Color: <span>' + esc(color) + '</span></div>' +
        '<div class="swatches">' + p.colors.map(function (c) {
          return '<button class="swatch' + (c === color ? ' on' : '') + (c.toLowerCase() === 'white' ? ' white' : '') + '" data-pd-color="' + esc(c) + '" aria-label="' + esc(c) + '" title="' + esc(c) +
            '" style="background:' + (D.COLOR_HEX[c.toLowerCase()] || '#aaa') + '"></button>';
        }).join('') + '</div>' +
        '<div class="opt-label">Availability</div><span class="stock' + (lowStock ? ' low' : '') + '">' + icon('check') + (lowStock ? 'Only ' + p.stock + ' left in stock' : 'In stock') + '</span>' +
        '<div class="buy-row"><div class="qty"><button data-qty="-1" aria-label="Decrease quantity">−</button><output aria-live="polite">' + qty + '</output><button data-qty="1" aria-label="Increase quantity">+</button></div>' +
        '<button class="btn btn-primary btn-lg" data-pd-add>' + icon('cart') + ' Add to Cart</button>' +
        '<button class="btn btn-dark btn-lg" data-pd-buy>Buy Now</button>' +
        '<button class="btn btn-outline wish-btn-lg" data-wish="' + p.id + '" aria-label="Toggle wishlist" style="position:static;width:auto;height:auto;border-radius:4px;padding:0 16px;box-shadow:none;color:' + (isWished(p.id) ? 'var(--red)' : 'var(--muted)') + '">' + icon(isWished(p.id) ? 'heart' : 'heartO') + '</button></div>' +
        '<ul class="trust"><li>🚚 Free shipping on orders over $50</li><li>🔄 30-day easy returns</li><li>🛡️ Genuine product · warranty included</li></ul></div>';
    }
    $('#pd-crumb-cat').textContent = p.category;
    $('#pd-crumb-cat').setAttribute('href', 'shop.html?category=' + p.category);
    $('#pd-crumb-name').textContent = p.name;
    render();

    $('#pd-desc-panel').textContent = p.description + ' Every EazygoX product is inspected before shipping and covered by our warranty.';
    $('#pd-spec-body').innerHTML = p.specs.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('');
    fillGrid($('#related'), PRODUCTS.filter(function (x) { return x.category === p.category && x.id !== p.id; }).concat(PRODUCTS.filter(function (x) { return x.category !== p.category; })).slice(0, 4));

    document.addEventListener('click', function (e) {
      var c = e.target.closest('[data-pd-color]');
      if (c) { color = c.getAttribute('data-pd-color'); render(); return; }
      var q = e.target.closest('[data-qty]');
      if (q) { qty = Math.max(1, Math.min(10, qty + Number(q.getAttribute('data-qty')))); $('.qty output').textContent = qty; return; }
      if (e.target.closest('[data-pd-add]')) { addToCart(p.id, color, qty); showToast(qty + ' × ' + p.name + ' added to cart'); return; }
      if (e.target.closest('[data-pd-buy]')) { addToCart(p.id, color, qty); location.href = 'checkout.html'; return; }
      var t = e.target.closest('[data-tab]');
      if (t) {
        $$('[data-tab]').forEach(function (b) { b.classList.toggle('on', b === t); });
        $$('.tab-panel').forEach(function (pn) { pn.hidden = pn.id !== 'tab-' + t.getAttribute('data-tab'); });
      }
    });
  };

  function cartRowHTML(it) {
    var p = D.byId(it.id); if (!p) return '';
    return '<div class="cart-row" data-key="' + it.id + '|' + esc(it.color) + '">' +
      '<div class="cart-prod"><a class="thumb" href="product.html?id=' + p.id + '" style="display:block">' + D.productArt(p.category, it.color) + '</a>' +
      '<div><a href="product.html?id=' + p.id + '"><b>' + esc(p.name) + '</b></a><small>Color: ' + esc(it.color) + '</small></div></div>' +
      '<div class="price" style="color:var(--ink);font-weight:700">' + money(p.price) + '</div>' +
      '<div><div class="qty"><button data-cq="-1" aria-label="Decrease">−</button><output>' + it.qty + '</output><button data-cq="1" aria-label="Increase">+</button></div></div>' +
      '<div class="price">' + money(p.price * it.qty) + '</div>' +
      '<button class="rm" data-remove aria-label="Remove item">' + icon('trash') + '</button></div>';
  }
  function summaryHTML(t, withCoupon, ctaHTML) {
    return '<h3>Order Summary</h3>' +
      '<div class="sum-line"><span>Subtotal</span><span>' + money(t.sub) + '</span></div>' +
      (t.disc ? '<div class="sum-line" style="color:var(--success)"><span>Coupon (' + t.coupon + ')</span><span>−' + money(t.disc) + '</span></div>' : '') +
      '<div class="sum-line"><span>Shipping</span>' + (t.ship === 0 ? '<span class="free">FREE</span>' : '<span>' + money(t.ship) + '</span>') + '</div>' +
      (withCoupon ? '<div class="coupon"><input id="coupon-in" placeholder="Coupon code" aria-label="Coupon code"><button class="btn btn-dark btn-sm" data-coupon>Apply</button></div><div class="hint" id="coupon-msg">Try <b>EAZY10</b> for 10% off.</div>' : '') +
      '<div class="sum-line total"><span>Total</span><span>' + money(t.total) + '</span></div>' + (ctaHTML || '');
  }

  pages.cart = function () {
    function render() {
      var root = $('#cart-root');
      if (!cart.length) {
        root.innerHTML = '<div class="card empty" style="grid-column:1/-1"><h3>Your cart is empty</h3><p class="hint" style="margin-bottom:18px">Looks like you haven\'t added anything yet.</p><a class="btn btn-primary" href="shop.html">Continue Shopping</a></div>';
        return;
      }
      var t = totals();
      root.innerHTML =
        '<section class="card" style="overflow:hidden"><div class="cart-head"><span>PRODUCT</span><span>PRICE</span><span>QUANTITY</span><span>SUBTOTAL</span><span></span></div>' +
        cart.map(cartRowHTML).join('') + '</section>' +
        '<aside class="card sum-card">' + summaryHTML(t, true, '<a class="btn btn-primary btn-block btn-lg" style="margin-top:16px" href="checkout.html">Checkout</a><a class="btn btn-text btn-block" style="margin-top:8px" href="shop.html">Continue Shopping</a>') + '</aside>';
      var c = store.get('egx_coupon', null);
      if (c) { $('#coupon-in').value = c; var m = $('#coupon-msg'); m.className = 'hint ok'; m.textContent = 'Coupon applied — 10% off'; }
    }
    document.addEventListener('click', function (e) {
      var row = e.target.closest('.cart-row');
      var cq = e.target.closest('[data-cq]');
      if (row && (cq || e.target.closest('[data-remove]'))) {
        var key = row.getAttribute('data-key').split('|');
        var idx = -1;
        cart.forEach(function (i, n) { if (i.id === key[0] && i.color === key[1]) idx = n; });
        if (idx < 0) return;
        if (cq) cart[idx].qty = Math.max(1, Math.min(10, cart[idx].qty + Number(cq.getAttribute('data-cq'))));
        else cart.splice(idx, 1);
        saveCart(); render();
      }
      if (e.target.closest('[data-coupon]')) {
        var code = $('#coupon-in').value.trim().toUpperCase();
        if (code === 'EAZY10') { store.set('egx_coupon', 'EAZY10'); render(); }
        else { store.set('egx_coupon', null); render(); var m = $('#coupon-msg'); m.className = 'hint bad'; m.textContent = code ? 'Sorry, that code is not valid.' : 'Enter a coupon code.'; }
      }
    });
    render();
  };

  pages.wishlist = function () {
    function render() {
      var list = wish.map(D.byId).filter(Boolean);
      $('#wish-count').textContent = list.length + ' saved item' + (list.length === 1 ? '' : 's');
      $('#wish-empty').hidden = list.length > 0;
      var g = $('#wish-grid'); g.hidden = list.length === 0;
      fillGrid(g, list);
    }
    document.addEventListener('click', function (e) { if (e.target.closest('[data-wish]')) setTimeout(render, 0); });
    render();
  };

  pages.checkout = function () {
    var SHIP = { standard: ['Standard Shipping', '5–7 business days', 0], express: ['Express Shipping', '2–3 business days', 9.99], overnight: ['Overnight Shipping', 'Next business day', 19.99] };
    var PAY = { card: 'Credit / Debit Card', paypal: 'PayPal', apple: 'Apple Pay' };
    var co = { step: 0, data: {}, ship: 'standard', pay: 'card', order: null };

    function shipCost() { return co.ship === 'standard' ? totals().ship : SHIP[co.ship][2]; }
    function miniItems() {
      return cart.map(function (it) {
        var p = D.byId(it.id); if (!p) return '';
        return '<div class="mini-item"><span class="thumb">' + D.productArt(p.category, it.color) + '</span><div class="grow"><b>' + esc(p.name) + '</b><small style="color:var(--soft)">' + esc(it.color) + ' · Qty ' + it.qty + '</small></div><b>' + money(p.price * it.qty) + '</b></div>';
      }).join('');
    }
    function stepper() {
      return '<div class="stepper" aria-label="Checkout progress">' + ['Shipping', 'Payment', 'Confirm'].map(function (n, i) {
        return (i ? '<span class="step-sep"></span>' : '') + '<span class="step' + (i === co.step ? ' on' : '') + (i < co.step ? ' done' : '') + '"><i>' + (i < co.step ? '✓' : i + 1) + '</i><span>' + n + '</span></span>';
      }).join('') + '</div>';
    }
    function fld(label, name, extra, full) {
      var v = co.data[name] || '';
      return '<div class="fld' + (full ? ' full' : '') + '"><label for="f-' + name + '">' + label + '</label><input id="f-' + name + '" name="' + name + '" value="' + esc(v) + '" ' + (extra || 'required') + '></div>';
    }
    function shippingStep() {
      return '<form id="co-form" novalidate><h2>Shipping Information</h2><div class="form-grid">' +
        fld('First name', 'first', 'required autocomplete="given-name"') + fld('Last name', 'last', 'required autocomplete="family-name"') +
        fld('Email address', 'email', 'type="email" required autocomplete="email"', true) + fld('Phone', 'phone', 'type="tel" required autocomplete="tel"', true) +
        fld('Street address', 'street', 'required autocomplete="street-address"', true) + fld('City', 'city', 'required autocomplete="address-level2"') + fld('State', 'state', 'required autocomplete="address-level1"') +
        fld('ZIP', 'zip', 'required autocomplete="postal-code"') +
        '<div class="fld"><label for="f-country">Country</label><select id="f-country" name="country">' + ['United States', 'Canada', 'United Kingdom', 'Australia', 'Cambodia'].map(function (c) { return '<option' + ((co.data.country || 'United States') === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
        '</div><h2 style="margin-top:26px">Shipping Method</h2>' +
        Object.keys(SHIP).map(function (k) {
          var cost = k === 'standard' ? totals().ship : SHIP[k][2];
          return '<label class="opt"><input type="radio" name="ship" value="' + k + '"' + (co.ship === k ? ' checked' : '') + '><span class="grow"><b>' + SHIP[k][0] + '</b><small>' + SHIP[k][1] + '</small></span><span class="amt">' + (cost === 0 ? 'FREE' : money(cost)) + '</span></label>';
        }).join('') +
        '<div class="actions"><a class="btn btn-outline" href="cart.html">Back to Cart</a><button class="btn btn-primary btn-lg" type="submit">Continue</button></div></form>';
    }
    function paymentStep() {
      return '<form id="co-form" novalidate><h2>Payment Method</h2>' +
        Object.keys(PAY).map(function (k) {
          return '<label class="opt"><input type="radio" name="pay" value="' + k + '"' + (co.pay === k ? ' checked' : '') + '><span class="grow"><b>' + PAY[k] + '</b></span></label>';
        }).join('') +
        '<fieldset id="card-fields" style="border:0;padding:0;margin:16px 0 0"' + (co.pay === 'card' ? '' : ' hidden disabled') + '><div class="form-grid">' +
        fld('Name on card', 'cardname', 'required autocomplete="cc-name"', true) +
        fld('Card number', 'cardnum', 'required inputmode="numeric" pattern="[0-9 ]{13,19}" placeholder="4242 4242 4242 4242" autocomplete="cc-number"', true) +
        fld('Expiry (MM/YY)', 'exp', 'required pattern="(0[1-9]|1[0-2])\\/[0-9]{2}" placeholder="MM/YY" autocomplete="cc-exp"') + fld('CVV', 'cvv', 'required inputmode="numeric" pattern="[0-9]{3,4}" placeholder="123" autocomplete="cc-csc"') +
        '</div><p class="hint" style="margin-top:10px">Demo only — never enter real card details in this mock-up.</p></fieldset>' +
        '<div class="actions"><button class="btn btn-outline" type="button" data-back>Back</button><button class="btn btn-primary btn-lg" type="submit">Continue</button></div></form>';
    }
    function reviewStep() {
      var d = co.data;
      return '<div><h2>Review Your Order</h2>' +
        '<div class="review-block"><h4>SHIPPING TO</h4>' + esc(d.first + ' ' + d.last) + '<br>' + esc(d.street) + ', ' + esc(d.city) + ', ' + esc(d.state) + ' ' + esc(d.zip) + '<br>' + esc(d.country) + ' · ' + esc(d.phone) + '</div>' +
        '<div class="review-block"><h4>SHIPPING METHOD</h4>' + SHIP[co.ship][0] + ' — ' + SHIP[co.ship][1] + '</div>' +
        '<div class="review-block"><h4>PAYMENT METHOD</h4>' + PAY[co.pay] + (co.pay === 'card' && d.cardnum ? ' ending in ' + esc(String(d.cardnum).replace(/\s/g, '').slice(-4)) : '') + '</div>' +
        '<div class="review-block"><h4>ITEMS</h4>' + miniItems() + '</div>' +
        '<div class="actions"><button class="btn btn-outline" type="button" data-back>Back</button><button class="btn btn-primary btn-lg" type="button" data-place>Place Order · ' + money(totals(shipCost()).total) + '</button></div></div>';
    }
    function doneStep() {
      return '<div class="done-card"><div class="tick">' + icon('check') + '</div><h2>Order Confirmed!</h2><p>Thank you for your purchase.</p>' +
        '<p>Order number <b>' + co.order + '</b></p><p class="hint">A confirmation email would be sent to ' + esc(co.data.email) + '.</p>' +
        '<a class="btn btn-primary" href="shop.html">Continue Shopping</a><a class="btn btn-outline" href="index.html">Back to Home</a></div>';
    }

    function render() {
      var main = $('#co-main'), side = $('#co-summary');
      if (co.order) { main.innerHTML = '<div class="card">' + doneStep() + '</div>'; side.hidden = true; return; }
      if (!cart.length) {
        main.innerHTML = '<div class="card empty"><h3>Your cart is empty</h3><a class="btn btn-primary" href="shop.html">Continue Shopping</a></div>'; side.hidden = true; return;
      }
      side.hidden = false;
      main.innerHTML = stepper() + '<div class="card form-card">' + [shippingStep, paymentStep, reviewStep][co.step]() + '</div>';
      var t = totals(shipCost());
      side.innerHTML = '<h3>Order Summary</h3>' + miniItems() +
        '<div style="margin-top:10px"></div>' +
        '<div class="sum-line"><span>Subtotal</span><span>' + money(t.sub) + '</span></div>' +
        (t.disc ? '<div class="sum-line" style="color:var(--success)"><span>Coupon (' + t.coupon + ')</span><span>−' + money(t.disc) + '</span></div>' : '') +
        '<div class="sum-line"><span>Shipping</span>' + (t.ship === 0 ? '<span class="free">FREE</span>' : '<span>' + money(t.ship) + '</span>') + '</div>' +
        '<div class="sum-line total"><span>Total</span><span>' + money(t.total) + '</span></div>';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function collect(form) {
      new FormData(form).forEach(function (v, k) { if (k === 'ship') co.ship = v; else if (k === 'pay') co.pay = v; else co.data[k] = v; });
    }
    document.addEventListener('submit', function (e) {
      if (e.target.id !== 'co-form') return;
      e.preventDefault();
      if (!e.target.reportValidity()) return;
      collect(e.target); co.step++; render();
    });
    document.addEventListener('change', function (e) {
      if (e.target.name === 'pay') {
        var fs = $('#card-fields'); var on = e.target.value === 'card';
        fs.hidden = !on; fs.disabled = !on; co.pay = e.target.value;
      }
      if (e.target.name === 'ship') {
        co.ship = e.target.value;
        var t = totals(shipCost());
        $('#co-summary .sum-line:nth-last-child(2)').innerHTML = '<span>Shipping</span>' + (t.ship === 0 ? '<span class="free">FREE</span>' : '<span>' + money(t.ship) + '</span>');
        $('#co-summary .sum-line.total').innerHTML = '<span>Total</span><span>' + money(t.total) + '</span>';
      }
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-back]')) { var f = $('#co-form'); if (f) collect(f); co.step = Math.max(0, co.step - 1); render(); }
      if (e.target.closest('[data-place]')) {
        co.order = 'EGX-' + String(Math.floor(100000 + Math.random() * 900000));
        cart = []; saveCart(); store.set('egx_coupon', null); render();
      }
    });
    render();
  };

  /* ------------------------------------------------------------- AI chat */
  function renderChat() {
    var box = document.createElement('div');
    box.innerHTML =
      '<button class="chat-fab" data-chat-toggle aria-label="Open chat assistant">' + icon('chat') + '</button>' +
      '<section class="chat-win" id="chat-win" aria-label="EazygoX assistant">' +
      '<div class="chat-head"><span class="bot">X</span><div><b>EazygoX Assistant</b><small>AI shopping help · replies instantly</small></div><button class="modal-close" data-chat-toggle aria-label="Close chat">' + icon('close') + '</button></div>' +
      '<div class="chat-body" id="chat-body"></div>' +
      '<div class="quick" id="chat-quick"></div>' +
      '<form class="chat-form" id="chat-form"><input id="chat-in" placeholder="Ask about products, shipping, orders…" aria-label="Message"><button type="submit" aria-label="Send">' + icon('send') + '</button></form></section>';
    while (box.firstChild) document.body.appendChild(box.firstChild);
    var QUICK = ['Find a phone under $500', 'Shipping options', 'Return policy', 'Track my order', 'Talk to a human'];
    $('#chat-quick').innerHTML = QUICK.map(function (q) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
    chatSay('bot', 'Hi! 👋 I\'m the EazygoX assistant. I can help you find products, check shipping and returns, or track an order.');
  }
  function chatSay(who, html) {
    var b = $('#chat-body'); var m = document.createElement('div');
    m.className = 'msg ' + who; m.innerHTML = html; b.appendChild(m); b.scrollTop = b.scrollHeight;
  }
  function productLinks(list) {
    return '<ul>' + list.slice(0, 3).map(function (p) { return '<li><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a> — ' + money(p.price) + '</li>'; }).join('') + '</ul>';
  }
  function chatReply(text) {
    var t = text.toLowerCase();
    var cats = CATEGORIES.map(function (c) { return c.name; });
    var m;
    var under = t.match(/under\s*\$?(\d+)/);
    var catHit = null;
    if (/phone|smartphone/.test(t)) catHit = 'Phones'; else if (/tablet|pad/.test(t)) catHit = 'Tablets'; else if (/earbud|earphone|headphone/.test(t)) catHit = 'Earbuds';
    else if (/monitor|display|screen/.test(t)) catHit = 'Displays'; else if (/laptop|notebook/.test(t)) catHit = 'Laptops';
    if (catHit || under) {
      var max = under ? Number(under[1]) : Infinity;
      var list = PRODUCTS.filter(function (p) { return (!catHit || p.category === catHit) && p.price <= max; }).sort(function (a, b) { return b.rating - a.rating; });
      if (list.length) return 'Here are some ' + (catHit ? catHit.toLowerCase() : 'products') + (under ? ' under $' + under[1] : '') + ' I\'d suggest:' + productLinks(list) + 'Want me to narrow it down by color or budget?';
      return 'I couldn\'t find an exact match. Browse everything in <a href="shop.html">the shop</a>.';
    }
    if (/ship|deliver/.test(t)) return 'We offer <b>Standard</b> (5–7 days, free over $50), <b>Express</b> (2–3 days, $9.99) and <b>Overnight</b> ($19.99).';
    if (/return|refund|warranty/.test(t)) return 'Returns are free within <b>30 days</b> in original condition. All products include manufacturer warranty.';
    if (/track|order|where/.test(t)) return 'Sure — share your order number (e.g. <b>EGX-123456</b>) and I\'ll check its status. <i>(Demo: no real orders are connected.)</i>';
    if (/human|agent|person|support/.test(t)) return 'I\'ve flagged this chat for our support team. A person will join within a few minutes. <i>(Demo)</i>';
    if (/discount|coupon|code|sale|deal/.test(t)) return 'Use code <b>EAZY10</b> in your cart for 10% off, or check the <a href="shop.html?filter=sale">Sale</a> page.';
    if (/^(hi|hello|hey)\b/.test(t)) return 'Hello! What are you looking for today?';
    m = 'I can help with <b>' + cats.join(', ').toLowerCase() + '</b>, shipping, returns and orders. Try asking “earbuds under $100”.';
    return m;
  }
  function chatAsk(text) {
    if (!text.trim()) return;
    chatSay('me', esc(text));
    var b = $('#chat-body'); var typing = document.createElement('div');
    typing.className = 'typing'; typing.innerHTML = '<i></i><i></i><i></i>'; b.appendChild(typing); b.scrollTop = b.scrollHeight;
    setTimeout(function () { typing.remove(); chatSay('bot', chatReply(text)); }, 650);
  }

  /* ------------------------------------------------------- global handlers */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      var add = t.closest('[data-add]');
      if (add) {
        var card = add.closest('.pcard'); var id = add.getAttribute('data-add'); var p = D.byId(id);
        addToCart(id, card ? card.getAttribute('data-color') : p.colors[0], 1); showToast(p.name + ' added to cart'); return;
      }
      var w = t.closest('.wish-btn[data-wish], [data-wish]');
      if (w && !w.closest('.pd-info')) { var on = toggleWish(w.getAttribute('data-wish')); showToast(on ? 'Added to wishlist' : 'Removed from wishlist'); return; }
      if (w && w.closest('.pd-info')) {
        var id2 = w.getAttribute('data-wish'); var on2 = toggleWish(id2);
        w.innerHTML = icon(on2 ? 'heart' : 'heartO'); w.style.color = on2 ? 'var(--red)' : 'var(--muted)'; showToast(on2 ? 'Added to wishlist' : 'Removed from wishlist'); return;
      }
      var sw = t.closest('.pcard [data-swatch]');
      if (sw) {
        var c = sw.closest('.pcard'); var pr = D.byId(c.getAttribute('data-id')); var col = sw.getAttribute('data-swatch');
        c.setAttribute('data-color', col);
        $$('.swatch', c).forEach(function (s) { s.classList.toggle('on', s === sw); });
        $('.pimg', c).innerHTML = D.productArt(pr.category, col); return;
      }
      var au = t.closest('[data-auth]'); if (au) { openAuth(au.getAttribute('data-auth')); return; }
      var tab = t.closest('[data-auth-tab]'); if (tab) { setAuthMode(tab.getAttribute('data-auth-tab')); return; }
      if (t.closest('[data-close-modal]') || t === $('#auth-modal')) { closeModal(); return; }
      if (t.closest('[data-fake-google]')) { signIn('Demo User', 'demo.user@gmail.com'); return; }
      if (t.closest('[data-open-drawer]')) { openDrawer(); return; }
      if (t.closest('[data-close-drawer]')) { closeDrawer(); return; }
      if (t.closest('[data-toggle-search]')) { $('#m-search').classList.toggle('open'); var inp = $('#m-search input'); if (inp) inp.focus(); return; }
      var ut = t.closest('[data-user-toggle]');
      if (ut) { var menu = $('.user-menu'); menu.hidden = !menu.hidden; return; }
      if (t.closest('[data-signout]')) { e.preventDefault(); signOut(); return; }
      if (t.closest('[data-chat-toggle]')) { $('#chat-win').classList.toggle('open'); if ($('#chat-win').classList.contains('open')) $('#chat-in').focus(); return; }
      var q = t.closest('[data-q]'); if (q) { chatAsk(q.getAttribute('data-q')); return; }
      var um = $('.user-menu'); if (um && !um.hidden && !t.closest('.nav-user')) um.hidden = true;
    });
    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (f.hasAttribute('data-search-form')) { e.preventDefault(); var v = $('input', f).value.trim(); location.href = 'shop.html' + (v ? '?q=' + encodeURIComponent(v) : ''); return; }
      if (f.id === 'auth-form') {
        e.preventDefault();
        var email = $('#a-email').value.trim(), pass = $('#a-pass').value;
        if (!/^\S+@\S+\.\S+$/.test(email)) { $('#a-email').focus(); showToast('Please enter a valid email'); return; }
        if (pass.length < 6) { $('#a-pass').focus(); showToast('Password needs at least 6 characters'); return; }
        signIn(authMode === 'register' ? $('#a-name').value.trim() : '', email); return;
      }
      if (f.id === 'chat-form') { e.preventDefault(); var inp = $('#chat-in'); chatAsk(inp.value); inp.value = ''; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); var cw = $('#chat-win'); if (cw) cw.classList.remove('open'); }
    });
  }

  /* ------------------------------------------------------------------ boot */
  document.addEventListener('DOMContentLoaded', function () {
    renderChrome();
    bindGlobal();
    var page = document.body.getAttribute('data-page');
    if (pages[page]) pages[page]();
    updateBadges();
  });
})();
