// The wok on the home page: it tosses by itself, and tosses harder when tapped.
(function () {
  const stage = document.getElementById("stage"), hero = document.getElementById("hero"), btn = document.getElementById("toss");
  if (!stage) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ingredient drawings, centred on 0,0
  const ART = {
    chunkA: "<path d=\"M-27 4C-30-12-16-26 0-25 12-28 27-19 28-4 32 10 20 24 5 24-8 29-25 20-27 4Z\" fill=\"currentColor\"/><path d=\"M-26 8C-20 18-6 19 6 16 18 14 26 6 28-4 32 10 20 24 5 24-8 29-24 21-26 8Z\" fill=\"#3a0a00\" opacity=\".28\"/><path d=\"M-15-11C-9-19 3-20 11-15\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".6\"/><circle cx=\"-14\" cy=\"-1\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/>",
    broc: "<path d=\"M-6 4C-8 16-11 24-13 31-5 36 5 36 12 31 9 22 7 14 7 4Z\" fill=\"#9cc35b\"/><path d=\"M1 6C0 18 2 26 3 34 7 34 10 33 12 31 9 22 7 14 7 4Z\" fill=\"#6f9c3b\"/><g fill=\"#1f6b2e\"><circle cx=\"-18\" cy=\"-2\" r=\"14\"/><circle cx=\"17\" cy=\"-1\" r=\"14\"/><circle cx=\"0\" cy=\"2\" r=\"14\"/><circle cx=\"-10\" cy=\"-16\" r=\"14\"/><circle cx=\"11\" cy=\"-16\" r=\"14\"/></g><g fill=\"#3b9440\"><circle cx=\"-19\" cy=\"-7\" r=\"9\"/><circle cx=\"15\" cy=\"-7\" r=\"9\"/><circle cx=\"-1\" cy=\"-5\" r=\"9\"/><circle cx=\"-10\" cy=\"-20\" r=\"9\"/><circle cx=\"10\" cy=\"-20\" r=\"9\"/></g><g fill=\"#7cc563\"><circle cx=\"-22\" cy=\"-11\" r=\"3.4\"/><circle cx=\"-14\" cy=\"-24\" r=\"3.6\"/><circle cx=\"7\" cy=\"-25\" r=\"3.6\"/><circle cx=\"13\" cy=\"-11\" r=\"3\"/><circle cx=\"-3\" cy=\"-10\" r=\"3.2\"/><circle cx=\"-6\" cy=\"-17\" r=\"2.4\"/></g>",
    pepper: "<path d=\"M-30 10C-22-12 0-22 28-14 31-9 30-4 27-1 4-8-12 0-19 16-24 18-29 15-30 10Z\" fill=\"currentColor\"/><path d=\"M-19 16C-12 0 4-8 27-1 29-3 30-6 30-9 6-16-14-8-24 17-22 17-20 17-19 16Z\" fill=\"#000\" opacity=\".2\"/><path d=\"M-22 3C-14-8 0-14 16-13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\" opacity=\".55\"/>",
    carrot: "<circle r=\"21\" fill=\"#d9601a\"/><circle r=\"18\" cx=\"-1\" cy=\"-2\" fill=\"#f58a2e\"/><circle r=\"9\" cx=\"-1\" cy=\"-2\" fill=\"#ffae52\"/><g stroke=\"#ffc27a\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".8\"><path d=\"M-1-13v-4M9-8l3-3M11 2h4M7 10l3 4M-3 12v3M-11 7l-4 3M-13-3h-4M-9-11l-3-3\"/></g>",
    pea: "<path d=\"M-34 4C-20-18 16-22 35-8 22 16-16 24-34 4Z\" fill=\"#4f9a34\"/><path d=\"M-34 4C-18 12 14 6 35-8 22 16-16 24-34 4Z\" fill=\"#2f7424\"/><g fill=\"#86c95a\"><circle cx=\"-17\" cy=\"-1\" r=\"6\"/><circle cx=\"-3\" cy=\"-4\" r=\"7\"/><circle cx=\"12\" cy=\"-7\" r=\"6\"/></g><path d=\"M35-8l7-3\" stroke=\"#2f7424\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
    shrimp: "<path d=\"M20-24C2-34-26-24-28 0-29 20-12 31 6 27 11 25 10 18 5 17-7 18-13 10-11 0-8-11 6-14 16-9 26-8 28-19 20-24Z\" fill=\"#ff9a73\"/><path d=\"M-28 0C-29 20-12 31 6 27 11 25 10 18 5 17-7 18-13 10-11 0L-16 2C-19 14-12 22 0 22-14 24-24 14-28 0Z\" fill=\"#d94f2b\" opacity=\".6\"/><g fill=\"none\" stroke=\"#fff3ea\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".85\"><path d=\"M7-27C5-22 5-18 6-13M-8-26C-8-20-5-15-2-11M-21-16C-16-13-13-10-10-6M-27 1C-22 1-17 1-12 2M-22 16C-18 14-14 11-11 8\"/></g><path d=\"M4 16C14 12 22 14 28 20 21 21 16 22 13 23 18 26 21 31 21 36 12 35 5 31 3 26Z\" fill=\"#e4502b\"/>",
    onion: "<circle r=\"11\" fill=\"none\" stroke=\"#2f8a3c\" stroke-width=\"6.5\"/><circle r=\"11.5\" fill=\"none\" stroke=\"#a5da74\" stroke-width=\"2.4\"/>",
    mush: "<path d=\"M-26-2C-24-21 24-21 26-2 26 6 16 6 9 5L7 21C3 26-4 26-8 21L-9 5C-17 6-26 6-26-2Z\" fill=\"#b98a60\"/><path d=\"M-20-3C-18-15 18-15 20-3 19 1 12 1 6 0L4 18C2 20-2 20-4 18L-6 0C-12 1-19 1-20-3Z\" fill=\"#f3ddbd\"/>",
    corn: "<g transform=\"rotate(-28)\"><rect x=\"-32\" y=\"-9\" width=\"64\" height=\"18\" rx=\"9\" fill=\"#e9b52c\"/><rect x=\"-32\" y=\"-9\" width=\"60\" height=\"10\" rx=\"5\" fill=\"#ffdc62\"/><g fill=\"#c78f14\" opacity=\".55\"><path d=\"M-22-6v13M-13-7v14M-4-8v16M5-8v16M14-7v14M23-5v11\" stroke=\"#c78f14\" stroke-width=\"2\"/></g></g>",
    chili: "<path d=\"M-30-8C-16 10 8 14 33 2 20 22-18 24-34 0Z\" fill=\"#d3161c\"/><path d=\"M-24 0C-10 11 6 13 20 9\" fill=\"none\" stroke=\"#ff9d8c\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M-31-3C-38-6-38-14-44-17\" fill=\"none\" stroke=\"#2f7424\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
  };
  const FOOD = [["shrimp"], ["broc"], ["chunkA", "#d9581c"], ["pepper", "#e8b21c"], ["carrot"], ["pea"], ["onion"], ["shrimp"], ["chunkA", "#c9471a"],
    ["pepper", "#3f9a3c"], ["mush"], ["corn"], ["chili"], ["broc"], ["onion"], ["carrot"]];
  const PILE = [["broc", -170, 6, 1], ["chunkA", -120, -6, 1.2, "#c9471a"], ["shrimp", -62, -12, 1.15], ["pea", -10, -4, 1.1], ["chunkA", 44, -14, 1.2, "#d9581c"],
    ["broc", 100, -8, 1], ["carrot", 150, 2, 1], ["pepper", 190, 8, 1, "#e8b21c"], ["shrimp", 8, 14, 1.1], ["mush", -96, 16, 1], ["pepper", 70, 16, 1, "#3f9a3c"]];
  const use = (id, c, t) => `<use href="#w-${id}"${c ? ` color="${c}"` : ""}${t ? ` transform="${t}"` : ""}/>`;

  stage.innerHTML = `<defs>${Object.keys(ART).map(k => `<g id="w-${k}">${ART[k]}</g>`).join("")}
    <linearGradient id="w-gold" x1="0" x2="1"><stop offset="0" stop-color="#b86f0b"/><stop offset=".16" stop-color="#f0a81f"/><stop offset=".34" stop-color="#fff0ae"/><stop offset=".5" stop-color="#ffc53d"/><stop offset=".78" stop-color="#d98c12"/><stop offset="1" stop-color="#8f5205"/></linearGradient>
    <linearGradient id="w-deep" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a0a00" stop-opacity="0"/><stop offset="1" stop-color="#5a0a00" stop-opacity=".62"/></linearGradient>
    <linearGradient id="w-in" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b1604"/><stop offset="1" stop-color="#9c5a0c"/></linearGradient></defs>
    <g id="w-all">
      <g id="w-fire"></g>
      <g class="w-pan"><path d="M282 2 470-42" stroke="#8f5205" stroke-width="26" stroke-linecap="round"/><path d="M330-10 500-50" stroke="#4a1a08" stroke-width="30" stroke-linecap="round"/><path d="M338-17 494-54" stroke="#8a3d18" stroke-width="7" stroke-linecap="round"/>
        <path d="M-284 6c-52-16-66 28-22 40" fill="none" stroke="#b86f0b" stroke-width="15" stroke-linecap="round"/>
        <ellipse rx="292" ry="54" fill="url(#w-gold)"/><ellipse cy="4" rx="272" ry="44" fill="url(#w-in)"/></g>
      <g id="w-pile">${PILE.map(([k, x, y, s, c]) => use(k, c, `translate(${x} ${y}) rotate(${x}) scale(${s})`)).join("")}</g>
      <g id="w-food"></g>
      <g class="w-pan"><path d="M-292 0C-284 138-160 214 0 214S284 138 292 0A292 54 0 0 1-292 0Z" fill="url(#w-gold)"/><path d="M-292 0C-284 138-160 214 0 214S284 138 292 0A292 54 0 0 1-292 0Z" fill="url(#w-deep)"/>
        <path d="M-292 0A292 54 0 0 0 292 0" fill="none" stroke="#fff3c4" stroke-width="7"/>
        <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".5"><path d="M-226 74c14 34 40 60 72 80" stroke-width="11"/><path d="M-140 164c10 5 18 9 28 12" stroke-width="9"/></g>
        <g fill="#7a4304" opacity=".2"><ellipse cx="-60" cy="96" rx="18" ry="10"/><ellipse cx="10" cy="120" rx="20" ry="11"/><ellipse cx="82" cy="98" rx="18" ry="10"/><ellipse cx="-26" cy="156" rx="16" ry="8"/><ellipse cx="52" cy="160" rx="16" ry="8"/><ellipse cx="146" cy="116" rx="14" ry="9"/><ellipse cx="-118" cy="122" rx="14" ry="9"/></g></g>
    </g>`;
  const $ = s => stage.querySelector(s), all = $("#w-all"), fire = $("#w-fire"), foodG = $("#w-food"), pile = $("#w-pile"), pans = stage.querySelectorAll(".w-pan");

  // Layout: right half on wide screens, bottom centre on phones
  let sc = 1, room = 400;
  function size() {
    const W = hero.clientWidth, H = hero.clientHeight, wide = W >= 900;
    sc = wide ? Math.min(W * .5 / 800, H / 830) : Math.min(W / 760, .62);
    const cx = wide ? W * .705 : W * .47, cy = H - (wide ? 265 : 232) * sc;
    const textEnd = wide ? 0 : document.querySelector(".hero-text").getBoundingClientRect().bottom - hero.getBoundingClientRect().top;
    room = Math.max(130, (cy - textEnd) / sc - (wide ? 70 : 24));
    stage.setAttribute("viewBox", `0 0 ${W} ${H}`);
    all.setAttribute("transform", `translate(${cx} ${cy}) scale(${sc})`);
    Object.assign(btn.style, { left: cx - 300 * sc + "px", top: cy - 60 * sc + "px", width: 600 * sc + "px", height: 275 * sc + "px" });
    hero.style.setProperty("--wx", cx + "px"); hero.style.setProperty("--wy", cy + "px");
  }

  // Fire: three layers of flickering tongues
  const LAYERS = [["#ff5a0c", 1, 0], ["#ffa51c", .7, 9], ["#fff2ae", .38, 21]];
  const TONGUES = [-250, -190, -130, -70, 0, 70, 130, 190, 250];
  const paths = LAYERS.map(([c]) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("fill", c); fire.append(p); return p; });
  let heat = 0;
  function flames(t) {
    LAYERS.forEach(([, k, ph], l) => {
      let d = "";
      TONGUES.forEach((x, i) => {
        const f = Math.sin(t * 7.3 + i * 2.1 + ph) * .5 + Math.sin(t * 12.7 + i * 4.7 + ph) * .3;
        const h = (170 + Math.abs(x) * .42 + f * 46 + heat * 90) * k, w = 58 * (.55 + k * .45), lean = Math.sin(t * 4.1 + i * 1.7 + ph) * 20 * k + x * .16 * k, b = 262, X = x * (.8 + k * .16);
        d += `M${X - w} ${b}C${X - w * 1.1} ${b - h * .45} ${X + lean - w * .2} ${b - h * .55} ${X + lean} ${b - h}C${X + lean + w * .35} ${b - h * .6} ${X + w * 1.1} ${b - h * .42} ${X + w} ${b}Z`;
      });
      paths[l].setAttribute("d", d);
    });
  }

  // Food in the air
  const G = 1500, items = [];
  let rnd = Math.random;
  function launch(hard) {
    const n = innerWidth < 900 ? 8 : 12;
    for (let i = 0; i < n + (hard ? 5 : 0); i++) {
      const [k, c] = FOOD[(launch.at = (launch.at || 0) + 1) % FOOD.length];
      const h = Math.min(room, 620) * (hard ? .55 + rnd() * .45 : .3 + rnd() * .6), vy = -Math.sqrt(2 * G * h), T = -2 * vy / G;
      const x = -170 + rnd() * 340, to = Math.max(-205, Math.min(205, x + (rnd() - .5) * 300));
      const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      el.innerHTML = use(k, c); foodG.append(el);
      items.push({ el, x, y: 6, vx: (to - x) / T, vy, a: rnd() * 360, va: (rnd() - .5) * 620, s: .95 + rnd() * .4, wait: rnd() * .12 });
    }
  }
  function step(dt) {
    for (let i = items.length - 1; i >= 0; i--) {
      const f = items[i];
      if (f.wait > 0) { f.wait -= dt; f.el.setAttribute("visibility", "hidden"); continue; }
      f.el.removeAttribute("visibility");
      f.vy += G * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.a += f.va * dt;
      if (f.y > 46 && f.vy > 0) { f.el.remove(); items.splice(i, 1); continue; }
      f.el.setAttribute("transform", `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.a.toFixed(1)}) scale(${f.s.toFixed(2)})`);
    }
  }

  // The flick of the wrist, as [time, angle, lift]
  const FLICK = [[0, 0, 0], [.2, 5, 16], [.36, -8, -26], [.62, 2, 6], [.9, 0, 0]];
  let tossAt = -9, thrown = true, hard = false;
  function pose(t) {
    let i = FLICK.findIndex(k => k[0] > t); if (i < 1) return [0, 0];
    const a = FLICK[i - 1], b = FLICK[i], p = (t - a[0]) / (b[0] - a[0]), e = p * p * (3 - 2 * p);
    return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
  }
  function toss(h) { tossAt = clock; thrown = false; hard = h; if (h) heat = 1; }

  let clock = 0, last = 0, seen = true, next = .5, running = false;
  function frame(now) {
    if (!seen || document.hidden) { last = 0; running = false; return; }
    const dt = last ? Math.min(.034, (now - last) / 1000) : .016; last = now; clock += dt;
    if (clock > next) { toss(false); next = clock + 2.7; }
    const t = clock - tossAt, [r, y] = pose(t), tr = `translate(0 ${y.toFixed(1)}) rotate(${r.toFixed(2)})`;
    if (!thrown && t > .27) { thrown = true; launch(hard); }
    pans.forEach(p => p.setAttribute("transform", tr)); pile.setAttribute("transform", tr);
    heat *= .97; flames(clock); step(dt);
    requestAnimationFrame(frame);
  }

  size(); flames(1.3);
  addEventListener("resize", size); document.fonts && document.fonts.ready.then(size); document.addEventListener("langchange", size);
  if (still) { // One frozen moment, the same every time
    let q = 7; rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    launch(false); launch(false); items.forEach(f => f.wait = 0);
    for (let i = 0; i < 26; i++) step(.016);
    btn.hidden = true; return;
  }
  btn.addEventListener("click", () => { toss(true); next = clock + 2.9; });
  const wake = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(hero);
  document.addEventListener("visibilitychange", wake);
})();
