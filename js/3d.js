// 3D pictures. Each one is a model filmed frame by frame and saved as a strip in images/3d/. Styles are in css/3d.css.
(function () {
  // name: [frames, way, seconds, frame width, frame height]. Way: 0 goes round, 1 goes there and back, 2 plays once.
  var FILMS = {
    envelope: [20, 1, 2.8, 130, 160], crack: [18, 2, 1.15, 460, 289], cookie: [26, 0, 3.4, 354, 242], lamp: [16, 0, 2.6, 150, 221], seal: [28, 0, 7, 220, 220], dishKung: [24, 1, 3.3, 340, 231],
    dishSweet: [24, 1, 3.2, 340, 231], dishRice: [24, 1, 3.5, 340, 231], book: [26, 1, 2.8, 210, 155], coinShou: [24, 0, 4.7, 156, 156], box: [22, 1, 3, 200, 233], coinChun: [24, 0, 5.2, 156, 156],
    card: [28, 0, 3.8, 200, 153], coinXiang: [24, 0, 5, 124, 124], coinJing: [24, 0, 4.8, 124, 124], coinNY: [24, 0, 5.2, 124, 124], bowl: [24, 0, 3, 200, 200], phone: [24, 0, 2.2, 190, 133],
    pin: [24, 0, 2.6, 130, 186], dishTso: [24, 1, 3.4, 340, 231], horse: [22, 0, 3, 150, 167], rabbit: [22, 0, 3, 150, 186], coinFu: [24, 0, 4.4, 156, 156], goat: [22, 0, 3, 150, 178],
    coinJin: [24, 0, 5, 156, 156], coinLa: [24, 0, 4.6, 124, 124], monkey: [22, 0, 3, 150, 156], dragon: [26, 0, 3, 150, 163], rooster: [22, 0, 3, 150, 158], snake: [22, 0, 3, 150, 144],
    tileZan: [20, 1, 3, 110, 110], dog: [22, 0, 3, 150, 156], bubble: [22, 0, 3, 170, 154], wok: [28, 0, 2.6, 220, 151], pig: [22, 0, 3, 150, 156], tileYan: [20, 1, 2.9, 110, 110],
    clock: [24, 0, 4, 170, 179], rat: [22, 0, 3, 150, 147], ox: [22, 0, 3, 150, 164], tiger: [22, 0, 3, 150, 142], tileHao: [20, 1, 2.8, 110, 110], chef: [24, 0, 3, 200, 225],
    eggroll: [22, 1, 2.9, 150, 126], soup: [22, 0, 3.2, 150, 122], chow: [24, 1, 3.4, 150, 102], eggfoo: [24, 1, 3.6, 150, 102], chicken: [22, 1, 3.1, 150, 144],
    ribs: [22, 1, 3.3, 150, 136], beef: [24, 1, 3.5, 150, 102], shrimp: [22, 1, 3, 150, 139], rice: [24, 1, 3.4, 150, 102],
    // large ones, for the dish window and the kitchen
    eggrollL: [22, 1, 3.4, 320, 270], soupL: [22, 0, 3.8, 320, 260], chowL: [24, 1, 3.8, 320, 217], eggfooL: [24, 1, 3.8, 320, 217], chickenL: [22, 1, 3.6, 280, 269],
    ribsL: [22, 1, 3.6, 320, 289], beefL: [24, 1, 3.8, 320, 217], shrimpL: [22, 1, 3.6, 300, 277], bowlL: [24, 0, 3, 300, 300], boxL: [22, 1, 3.4, 260, 302],
    chefL: [24, 0, 3.2, 260, 293], wokL: [28, 0, 2.4, 470, 323], fire: [26, 0, 1.9, 420, 254]
  };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, canSee = 'IntersectionObserver' in window;
  if (!canSee) return;
  function all(q, root) { return Array.prototype.slice.call((root || document).querySelectorAll(q)); }

  // Files load shortly before they are needed, and only pictures on screen move
  var loads = {};
  function load(name) {
    return loads[name] = loads[name] || new Promise(function (ok, no) { var i = new Image(); i.onload = ok; i.onerror = no; i.src = 'images/3d/' + name + '.webp'; });
  }
  function show(el, name) {
    var f = FILMS[name];
    el.style.setProperty('--frames', f[0]); el.style.setProperty('--time', f[2] + 's'); el.style.setProperty('--ratio', f[3] + '/' + f[4]);
    el.style.setProperty('--way', f[1] === 1 ? 'alternate' : 'normal');
    el.style.setProperty('--rest', (f[1] === 1 ? Math.round((f[0] - 1) / 2) : f[1] === 2 ? f[0] - 1 : 0) / f[0]);   // the frame shown when nothing moves
    el.classList.toggle('once', f[1] === 2);
    el.dataset.film = name;
    return load(name).then(function () { el.firstChild.style.backgroundImage = 'url("images/3d/' + name + '.webp")'; });
  }
  var near = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && e.target.start3d) { e.target.start3d(); e.target.start3d = null; near.unobserve(e.target); } });
  }, { rootMargin: '500px' });
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting && !calm); }); }, { rootMargin: '40px' });

  function film(name) {
    var el = document.createElement('i'), f = FILMS[name];
    el.className = 'd3'; el.setAttribute('aria-hidden', 'true'); el.style.setProperty('--ratio', f[3] + '/' + f[4]);
    el.append(document.createElement('em'));   // the strip
    seen.observe(el);
    return el;
  }
  // Puts a 3D picture in place of a flat one. The flat one stays until the picture has loaded, and if it never does.
  function swap(box, name) {
    if (!box || box.dataset.has3d) return;
    box.dataset.has3d = name;
    box.start3d = function () { var el = film(name); show(el, name).then(function () { box.classList.add('is3d'); box.prepend(el); }, function () { delete box.dataset.has3d; }); };
    near.observe(box);
  }
  // Adds a 3D picture at the top of a card
  function add(card, name, className) {
    if (!card) return null;
    var box = document.createElement('span');
    box.className = className || 'pic3d'; box.setAttribute('aria-hidden', 'true');
    card.prepend(box);
    return fill(box, name);
  }
  function fill(box, name) {
    var el = film(name);
    box.append(el);
    box.start3d = function () { show(el, name).catch(function () { box.remove(); }); };
    near.observe(box);
    return box;
  }

  window.film3d = function (box, name) { return FILMS[name] ? fill(box, name) : null; };   // for dish.js

  // ---------- Welcome ----------
  swap(document.querySelector('.hero .seal'), 'seal');
  all('.hero .lantern').forEach(function (l) { swap(l, 'lamp'); });
  var cookie = document.getElementById('cookie');
  if (cookie) {
    swap(cookie, 'cookie');
    cookie.addEventListener('click', function () {
      var el = cookie.querySelector('.d3'); if (!el) return;
      show(el, 'crack').then(function () { var strip = el.firstChild; el.classList.add('open'); strip.style.animationName = 'none'; void strip.offsetWidth; strip.style.animationName = ''; }, function () {});
    });
    cookie.addEventListener('pointerenter', function () { load('crack').catch(function () {}); }, { once: true });
  }

  // ---------- What drifts behind the glass (made by glass.js, sometimes again after a resize) ----------
  var COINS = { '福': 'coinFu', '金': 'coinJin', '寿': 'coinShou', '春': 'coinChun' };
  function drifting(root) {
    all('.floats b, .hero > .afloat', root).forEach(function (b) {
      swap(b, b.classList.contains('f-coin') ? COINS[b.textContent] : b.classList.contains('f-lantern') ? 'lamp' : 'envelope');
    });
  }
  drifting();
  var refill = new MutationObserver(function () { drifting(); });
  all('.floats').forEach(function (f) { refill.observe(f, { childList: true }); });

  // ---------- Dishes ----------
  var DISHES = { 'Sweet & Sour Chicken': 'dishSweet', "General Tso's Chicken": 'dishTso', 'Kung Po Chicken': 'dishKung', 'House Special Fried Rice': 'dishRice' };
  all('.fav-card').forEach(function (card) {
    var name = DISHES[card.dataset.dish || (card.querySelector('[data-dish-name]') || { dataset: {} }).dataset.dishName];
    var box = name && add(card, name, 'dish3d');
    if (!box) return;
    if (!calm) for (var i = 0; i < 3; i++) box.append(document.createElement('i'));
    // Moving the mouse across a card turns the plate
    if (calm || !matchMedia('(hover: hover)').matches) return;
    var plate = box.firstChild, strip = plate.firstChild, frames = FILMS[name][0];
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      plate.classList.add('held'); strip.style.transform = 'translateX(' + -Math.round(x * (frames - 1)) / frames * 100 + '%)';
    }, { passive: true });
    card.addEventListener('pointerleave', function () { plate.classList.remove('held'); strip.style.transform = ''; });
  });

  // ---------- Cards ----------
  function each(q, names) { all(q).forEach(function (c, i) { if (names[i]) add(c, names[i]); }); }
  each('.trust-row > div', ['wok', 'chef', 'box']);
  each('.pillars .pillar', ['wok', 'chef', 'bowl']);
  each('.how-grid > div', ['book', 'box', 'card']);
  each('#come-by .card', ['clock', 'pin', 'phone']);
  each('#contact .card', ['phone', 'pin', 'bubble']);
  all('.cuisine .glyph').forEach(function (g) { swap(g, { '辣': 'coinLa', '湘': 'coinXiang', '京': 'coinJing', NY: 'coinNY' }[g.textContent]); });
  all('.rev-card .glyph').forEach(function (g) { swap(g, { '好': 'tileHao', '赞': 'tileZan', '言': 'tileYan' }[g.textContent]); });
  swap(document.querySelector('.map-pin'), 'pin');
  var ANIMALS = { '鼠': 'rat', '牛': 'ox', '虎': 'tiger', '兔': 'rabbit', '龙': 'dragon', '蛇': 'snake', '马': 'horse', '羊': 'goat', '猴': 'monkey', '鸡': 'rooster', '狗': 'dog', '猪': 'pig' };
  all('.zodiac-item').forEach(function (z) { swap(z.querySelector('.zpic'), ANIMALS[z.querySelector('.cn').textContent]); });

  // ---------- Menu sections (site.js draws the menu again for each category and language) ----------
  var SECTIONS = { sec_appetizers: 'eggroll', sec_soups: 'soup', sec_fried: 'rice', sec_chow: 'chow', sec_lo: 'wok', sec_mei: 'bowl', sec_egg: 'eggfoo', sec_chicken: 'chicken',
    sec_pork: 'ribs', sec_beef: 'beef', sec_seafood: 'shrimp', sec_chef: 'chef', sec_combo: 'box', sec_sides: 'cookie' };
  var grid = document.getElementById('menu-grid');
  if (grid) {
    var sections = function () {
      all('.sec3d:empty', grid).forEach(function (box) { var name = SECTIONS[box.dataset.section]; if (name) { box.classList.add('pic3d'); fill(box, name); } else box.remove(); });
    };
    sections(); new MutationObserver(sections).observe(grid, { childList: true });
  }

  // ---------- Cart ----------
  add(document.getElementById('thanks'), 'box');
  var lines = document.getElementById('cart-lines');
  if (lines) {
    var empty = add(lines.parentNode, 'box'), look = function () {
      empty.style.display = lines.children.length ? 'none' : '';
      // A small still picture beside each dish: the first frame of its strip
      all('.cart-pic', lines).forEach(function (b) { var f = FILMS[b.dataset.film]; b.style.cssText = 'aspect-ratio:' + f[3] + '/' + f[4] + ';background:url("images/3d/' + b.dataset.film + '.webp") 0 0/' + f[0] * 100 + '% 100% no-repeat'; });
    };
    empty.id = 'cart-empty3d'; lines.before(empty); look(); new MutationObserver(look).observe(lines, { childList: true });
  }
  if (!calm) load('coinFu').then(function () { document.documentElement.classList.add('coin3d'); }, function () {});
})();
