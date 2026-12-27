// Golden Wok site behaviour. Content (menu, hours, phrases) lives in data.js.

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const LANGS = ["en", "zh", "es", "fr"];
const ORDER_URL = "https://www.goldenwoklexington.com/menu";
const CHAT_URL = "https://golden-wok-chat.david-juni-works.workers.dev/chat"; // Your Cloudflare Worker, see backend/chat-worker.js
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Small helpers ----------
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private browsing */ } }
};
let LANG = LANGS.includes(store.get("gw_lang")) ? store.get("gw_lang")
  : LANGS.includes((navigator.language || "").slice(0, 2)) ? navigator.language.slice(0, 2) : "en";
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const T = (key, vars = {}) => (I18N[LANG][key] || I18N.en[key] || key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const N = name => LANG === "en" || !NAMES[name] ? name : NAMES[name][LANGS.indexOf(LANG) - 1];

// ---------- Menu lookup ----------
const DISH = {};
MENU.forEach(sec => sec.items.forEach(([n, name, price, o = {}]) => {
  DISH[n] = { n, name, prices: [].concat(price), sizes: Array.isArray(price) ? (o.size === "sm" ? ["sm", "lg"] : ["pt", "qt"]) : [""], combo: !!sec.combo, ...o };
}));
const dishLabel = (d, size) => N(d.name) + (d.combo ? ` (${T("combo")})` : "") + (d.sizes[size] ? `, ${T(d.sizes[size])}` : "");

// ---------- Cart: kept on this device for 12 hours, so it survives changing pages ----------
let cart = [];
try {
  const saved = JSON.parse(store.get("gw_cart"));
  if (Date.now() - saved.at < 432e5) cart = saved.items.filter(i => DISH[i.n] && DISH[i.n].prices[i.s] && i.q > 0);
} catch { /* no saved order */ }
const count = () => cart.reduce((s, i) => s + i.q, 0);
const subtotal = () => cart.reduce((s, i) => s + i.q * DISH[i.n].prices[i.s], 0);
const inCart = (n, s) => (cart.find(i => i.n === n && i.s === s) || { q: 0 }).q;
function change(n, s, by) {
  let line = cart.find(i => i.n === n && i.s === s);
  if (!line) cart.push(line = { n, s, q: 0 });
  line.q = Math.min(99, line.q + by);
  cart = cart.filter(i => i.q > 0);
  saveCart();
}
function saveCart() { store.set("gw_cart", JSON.stringify({ at: Date.now(), items: cart })); renderCart(); }

// A price button. Used on the menu and on the home page table.
const priceBtn = (d, s) => `<button class="price" type="button" data-add="${d.n}" data-size="${s}" aria-label="${esc(T("add_label", { n: dishLabel(d, s), p: money(d.prices[s]) }))}">` +
  `${d.sizes[s] ? `<small>${T(d.sizes[s])}</small>` : ""}<span>${money(d.prices[s])}</span><i aria-hidden="true">${inCart(d.n, s) || "+"}</i></button>`;
function paintPrices() {
  $$("[data-add]").forEach(b => {
    const q = inCart(b.dataset.add, +b.dataset.size);
    b.classList.toggle("on", q > 0); b.lastElementChild.textContent = q || "+";
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  change(b.dataset.add, +b.dataset.size, 1);
  say(T("added", { n: dishLabel(DISH[b.dataset.add], +b.dataset.size) }));
  if (calm) return;
  const a = b.getBoundingClientRect(), z = $("#cart-open").getBoundingClientRect();
  const dx = z.left + z.width / 2 - a.right + 16, dy = z.top + z.height / 2 - a.top - a.height / 2;
  const box = Object.assign(document.createElement("img"), { src: "images/dishes/" + imgFor(b.dataset.add) + ".svg", alt: "", className: "fly" });
  Object.assign(box.style, { left: a.right - 16 + "px", top: a.top + a.height / 2 + "px" });
  document.body.append(box);
  box.animate([{ transform: "translate(-50%,-50%) scale(.5)" }, { transform: `translate(-50%,-50%) translate(${dx * .4}px,${dy * .5 - 90}px) scale(1.2) rotate(200deg)`, offset: .45 },
    { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.2) rotate(420deg)`, opacity: .6 }], { duration: 750, easing: "cubic-bezier(.4,0,.3,1)" })
    .onfinish = () => { box.remove(); $("#cart-open").animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], 260); };
});
const imgFor = n => (MENU.find(s => s.items.some(i => i[0] === n)) || {}).img || "general";

// ---------- Order drawer, bottom bar and chat (the same on every page) ----------
document.body.insertAdjacentHTML("beforeend", `
<div class="dock" id="dock"><a class="call" href="tel:+18592660538" data-i18n="m_call"></a><a class="go" href="menu.html" data-i18n="m_order"></a>
  <button class="view" type="button" id="dock-view"><b></b><span data-i18n="view_order"></span><em></em></button></div>
<dialog class="drawer" id="drawer" aria-labelledby="drawer-t">
  <header><h2 id="drawer-t"></h2><button class="x" type="button" data-close data-i18n-label="close">&times;</button></header>
  <div class="pane" data-pane="cart">
    <ul id="lines"></ul><p class="empty" id="empty" data-i18n="cart_empty"></p>
    <div class="foot-pane"><p class="sum"><span data-i18n="subtotal"></span><b id="cart-sub"></b></p>
      <button class="btn red wide" type="button" id="to-form" data-i18n="checkout"></button>
      <button class="link" type="button" id="clear" data-i18n="clear"></button></div>
    <a class="btn red wide" id="to-menu" href="menu.html" data-i18n="full_menu"></a>
  </div>
  <form class="pane" data-pane="form" id="form" novalidate>
    <fieldset class="seg"><legend data-i18n="how"></legend>
      <label><input type="radio" name="how" value="pickup" checked><span data-i18n="pickup_opt"></span></label>
      <label><input type="radio" name="how" value="delivery"><span data-i18n="delivery_opt"></span></label></fieldset>
    <label class="f"><span data-i18n="f_name"></span><input id="f-name" autocomplete="name"></label>
    <label class="f"><span data-i18n="f_phone"></span><input id="f-phone" type="tel" autocomplete="tel"></label>
    <label class="f" id="addr"><span data-i18n="f_addr"></span><input id="f-addr" autocomplete="street-address"></label>
    <label class="f"><span data-i18n="f_when"></span><select id="f-when"><option value="As soon as possible" data-i18n="when_asap"></option><option value="In 30 minutes" data-i18n="when_30"></option><option value="In 1 hour" data-i18n="when_60"></option></select></label>
    <label class="f"><span data-i18n="f_notes"></span><textarea id="f-notes" rows="2" maxlength="100"></textarea></label>
    <fieldset class="seg tips"><legend data-i18n="tip_title"></legend>
      ${[10, 15, 20, 25].map(p => `<label><input type="radio" name="tip" value="${p}"${p === 20 ? " checked" : ""}><span>${p}%</span></label>`).join("")}
      <label><input type="radio" name="tip" value="custom"><span data-i18n="tip_custom"></span></label></fieldset>
    <label class="f" id="tip-row"><span data-i18n="tip_amount"></span><input id="tip" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00"></label>
    <fieldset class="seg"><legend data-i18n="pay_t"></legend>
      <label><input type="radio" name="pay" value="online" checked><span><b data-i18n="pay_online"></b><small data-i18n="pay_online_p"></small></span></label>
      <label><input type="radio" name="pay" value="person"><span><b data-i18n="pay_person"></b><small data-i18n="pay_person_p"></small></span></label></fieldset>
    <div class="foot-pane"><div id="totals"></div><p class="small" data-i18n="pay_note"></p><p class="err" id="err" role="alert"></p>
      <button class="btn red wide" type="submit" data-i18n="continue_btn"></button></div>
  </form>
  <div class="pane" data-pane="last">
    <p class="lead" data-i18n="last_p"></p>
    <pre id="ticket" tabindex="0"></pre>
    <p class="ctas last"><a class="btn" id="pay-link" href="${ORDER_URL}" target="_blank" rel="noopener" data-i18n="open_pay"></a><a class="btn" id="call-link" href="tel:+18592660538" data-i18n="con_call"></a>
      <button class="btn plain" type="button" id="copy" data-i18n="copy"></button><button class="link" type="button" id="back" data-i18n="back"></button></p>
  </div>
</dialog>
<button class="chat-btn" id="chat-btn" type="button" aria-expanded="false" aria-controls="chat"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/></svg><span data-i18n="chat_btn"></span></button>
<section class="chat" id="chat" aria-labelledby="chat-t" hidden>
  <header><h2 id="chat-t" data-i18n="chat_t"></h2><button class="x" type="button" id="chat-x" data-i18n-label="close">&times;</button></header>
  <div class="log" id="log" aria-live="polite"></div>
  <form id="chat-form"><input id="chat-in" maxlength="500" autocomplete="off" data-i18n-ph="chat_ph" data-i18n-label="chat_ph"><button class="btn red" data-i18n="chat_send"></button></form>
</section>
<p class="toast" id="toast" role="status"></p>`);

const drawer = $("#drawer"), pick = n => $(`input[name="${n}"]:checked`).value, val = id => $("#" + id).value.trim();
let pane = "cart", toastT;
function say(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800); }
function show(p) {
  pane = p;
  $$(".pane", drawer).forEach(el => el.hidden = el.dataset.pane !== p);
  $("#drawer-t").textContent = T(p === "cart" ? "cart_open" : p === "form" ? "checkout" : "last_t");
  if (p === "form") renderTotals();
  if (!drawer.open) drawer.showModal();
  drawer.scrollTop = 0;
}
function renderCart() {
  const n = count();
  $("#cart-count").textContent = n; $("#cart-open").classList.toggle("has", n > 0);
  $("#dock").classList.toggle("has", n > 0); $("#dock-view b").textContent = n; $("#dock-view em").textContent = money(subtotal());
  $("#lines").innerHTML = cart.map((i, x) => {
    const d = DISH[i.n], name = dishLabel(d, i.s);
    return `<li><img src="images/dishes/${imgFor(i.n)}.svg" alt="" width="56" height="56"><div><b>${esc(name)}</b><small>${d.n} · ${money(d.prices[i.s])}</small></div>
      <span class="qty"><button type="button" data-line="${x}" data-by="-1" aria-label="${esc(T("remove_one") + ": " + name)}">&minus;</button><b>${i.q}</b><button type="button" data-line="${x}" data-by="1" aria-label="${esc(T("add_one") + ": " + name)}">+</button></span>
      <strong>${money(i.q * d.prices[i.s])}</strong></li>`;
  }).join("");
  $("#cart-sub").textContent = money(subtotal());
  $("#empty").hidden = $("#to-menu").hidden = n > 0;
  $('[data-pane="cart"] .foot-pane').hidden = !n;
  paintPrices();
  if (pane === "form") renderTotals();
}
const fee = () => pick("how") === "delivery" ? DELIVERY_FEE : 0;
const tip = () => pick("tip") === "custom" ? Math.max(0, parseFloat($("#tip").value) || 0) : Math.round(subtotal() * pick("tip")) / 100;
function renderTotals() {
  $("#addr").hidden = !fee(); $("#tip-row").hidden = pick("tip") !== "custom";
  const pct = pick("tip") === "custom" ? "" : ` (${Number(pick("tip"))}%)`, row = (k, v, c = "") => `<p class="sum ${c}"><span>${esc(k)}</span><b>${money(v)}</b></p>`;
  $("#totals").innerHTML = row(T("subtotal"), subtotal()) + (fee() ? row(T("delivery_fee"), fee()) : "") + row(T("tip_amount") + pct, tip()) + row(T("est_total"), subtotal() + fee() + tip(), "grand");
}
// Written in English, with dish numbers, so the kitchen always reads it the same way.
function ticket() {
  const del = fee() > 0, L = { pt: "Pint", qt: "Quart", sm: "Small", lg: "Large" };
  return ["GOLDEN WOK ORDER", `${del ? "Delivery" : "Pickup"}: ${$("#f-when").value}`, `Name: ${val("f-name")}`, `Phone: ${val("f-phone")}`, ...(del ? [`Address: ${val("f-addr")}`] : []), "",
    ...cart.map(i => { const d = DISH[i.n], s = L[d.sizes[i.s]]; return `${i.q} x #${d.n} ${d.name}${d.combo ? " (Combo)" : ""}${s ? `, ${s}` : ""}  ${money(i.q * d.prices[i.s])}`; }), "",
    `Subtotal: ${money(subtotal())}`, ...(del ? [`Delivery fee: ${money(DELIVERY_FEE)}`] : []), `Tip: ${money(tip())}`, `Total before tax: ${money(subtotal() + fee() + tip())}`,
    `Payment: ${pick("pay") === "online" ? "Online" : "In person"}`, ...(val("f-notes") ? [`Notes: ${val("f-notes")}`] : [])].join("\n");
}
$("#cart-open").onclick = $("#dock-view").onclick = () => show("cart");
$("#to-form").onclick = () => show("form");
$("#back").onclick = () => show("form");
$("#clear").onclick = () => { cart = []; saveCart(); };
$("#lines").onclick = e => { const b = e.target.closest("[data-line]"); if (!b) return; const { line, by } = b.dataset, i = cart[line]; change(i.n, i.s, +by); const f = $(`[data-line="${line}"][data-by="${by}"]`) || $("#to-menu"); f && f.focus(); };
drawer.addEventListener("click", e => { if (e.target === drawer || e.target.closest("[data-close]")) drawer.close(); });
$("#form").addEventListener("input", () => { renderTotals(); $("#err").textContent = ""; });
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const bad = !val("f-name") ? ["err_name", "f-name"] : (val("f-phone").match(/\d/g) || []).length < 7 ? ["err_phone", "f-phone"] : fee() && !val("f-addr") ? ["err_addr", "f-addr"] : null;
  if (bad) { $("#err").textContent = T(bad[0]); $("#" + bad[1]).focus(); return; }
  if (fee() && subtotal() < DELIVERY_MIN) { $("#err").textContent = T("err_min", { min: money(DELIVERY_MIN), more: money(DELIVERY_MIN - subtotal()) }); return; }
  $("#ticket").textContent = ticket();
  const online = pick("pay") === "online"; // The way they chose to pay decides the main button
  $("#pay-link").className = "btn " + (online ? "red" : "plain"); $("#call-link").className = "btn " + (online ? "plain" : "red");
  show("last"); copyTicket();
});
async function copyTicket(tell) {
  try { await navigator.clipboard.writeText($("#ticket").textContent); if (tell) say(T("copied")); }
  catch { if (tell) { getSelection().selectAllChildren($("#ticket")); say(T("copy_manual")); } }
}
$("#copy").onclick = () => copyTicket(true);

// ---------- Opening hours ----------
const nyNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { day: HOURS.findIndex(h => h[0] === p.weekday.toLowerCase()), time: +p.hour + p.minute / 60, date: `${p.year}-${p.month}-${p.day}` };
};
const clock = h => { const m = String(Math.round(h % 1 * 60)).padStart(2, "0"), H = Math.floor(h); return LANG === "en" ? `${H % 12 || 12}${m === "00" ? "" : ":" + m} ${H < 12 ? "AM" : "PM"}` : LANG === "fr" ? `${H} h${m === "00" ? "" : " " + m}` : `${H}:${m}`; };
function renderHours() {
  const { day, time } = nyNow(), [, open, close] = HOURS[day], isOpen = open != null && time >= open && time < close;
  let msg;
  if (isOpen) msg = T("open_until", { t: clock(close) });
  else if (open != null && time < open) msg = T("open_later");
  else { let d = 1; while (HOURS[(day + d) % 7][1] == null) d++; const name = T("day_" + HOURS[(day + d) % 7][0]); msg = T("open_next", { d: LANG === "es" || LANG === "fr" ? name.toLowerCase() : name }); }
  $$("#status").forEach(s => { s.classList.toggle("open", isOpen); s.lastElementChild.textContent = msg; });
  const body = $("#hours tbody");
  if (body) body.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => { const [k, a, b] = HOURS[i]; return `<tr${i === day ? ' class="today"' : ""}><th scope="row">${T("day_" + k)}${i === day ? ` <small>${T("today")}</small>` : ""}</th><td>${a == null ? T("closed") : `${clock(a)} – ${clock(b)}`}</td></tr>`; }).join("");
}
setInterval(() => { renderHours(); renderNotice(); }, 60000);

// ---------- Menu page ----------
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function renderMenu() {
  const box = $("#menu"); if (!box) return;
  $("#cats").innerHTML = MENU.map(s => `<a href="#${s.title}">${T(s.title)}</a>`).join("");
  box.innerHTML = MENU.map(s => `<section class="course" id="${s.title}"><div class="course-h"><img class="plate" src="images/dishes/${s.img}.svg" alt="" width="400" height="400" loading="lazy"><div><h2>${T(s.title)}</h2>${s.note ? `<p>${T(s.note)}</p>` : ""}</div></div><ul>${s.items.map(([n]) => {
    const d = DISH[n];
    return `<li data-q="${esc(plain(`${n} ${d.name} ${N(d.name)}`))}"><b class="no">${n}</b><div class="nm"><span>${esc(N(d.name))}${d.hot ? `<svg class="hot" viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="${T("spicy")}"><title>${T("spicy")}</title><path fill="#d3161c" d="M4 9c4 4 10 5 17 1-3 8-13 11-18 2-1-2 0-4 1-3Z"/><path d="M4.5 9C3 8 4 5 2 4" fill="none" stroke="#0f7a5c" stroke-width="2.4" stroke-linecap="round"/></svg>` : ""}</span>${d.desc ? `<small>${esc(N(d.desc))}</small>` : ""}</div><i class="dots"></i><div class="prices">${d.prices.map((_, i) => priceBtn(d, i)).join("")}</div></li>`;
  }).join("")}</ul></section>`).join("");
  search(); watchCats(); arrive();
}
function search() {
  const q = plain(val("search")); let any = false;
  $$(".course").forEach(c => { let hit = false; $$("li", c).forEach(li => { li.hidden = !!q && !li.dataset.q.includes(q); hit = hit || !li.hidden; }); c.hidden = !hit; any = any || hit; });
  $("#none").hidden = any; if (!any) $("#none").textContent = T("no_results", { q: val("search") });
}
let catsIO;
function watchCats() {
  if (catsIO) catsIO.disconnect();
  const links = $$("#cats a"), bar = $("#cats");
  catsIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => { const on = a.hash === "#" + e.target.id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "true"); bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2, behavior: calm ? "auto" : "smooth" }); } else a.removeAttribute("aria-current"); });
  }), { rootMargin: "-30% 0px -65% 0px" });
  $$(".course").forEach(c => catsIO.observe(c));
}
if ($("#search")) $("#search").addEventListener("input", search);

// ---------- Home: the turntable ----------
const TABLE = [["88", "general", "d_general"], ["45", "noodles", "d_lomein"], ["50", "sweetsour", "d_sweet"], ["26", "friedrice", "d_rice"], ["95", "kungpo", "d_kungpo"], ["2", "rolls", "d_roll"]];
let spin = 0, auto;
function renderTable(first) {
  const disc = $("#disc"); if (!disc) return;
  if (first) disc.insertAdjacentHTML("beforeend", TABLE.map(([, img], i) => `<button type="button" class="seat" style="--i:${i}" data-seat="${i}"><img src="images/dishes/${img}.svg" alt="" width="400" height="400" draggable="false"></button>`).join(""));
  const at = ((spin % 6) + 6) % 6, [n, , k] = TABLE[at], d = DISH[n];
  disc.style.setProperty("--spin", -spin);
  $$(".seat").forEach((s, i) => { s.classList.toggle("on", i === at); s.setAttribute("aria-label", N(DISH[TABLE[i][0]].name)); });
  $("#picked").innerHTML = `<p class="no">${n}</p><h3>${esc(N(d.name))}</h3><p>${T(k)}</p><div class="prices">${d.prices.map((_, i) => priceBtn(d, i)).join("")}</div>`;
  paintPrices();
}
if ($("#disc")) {
  const susan = $("#susan"), go = by => { spin += by; renderTable(); }, stop = () => clearInterval(auto), turn = by => { stop(); go(by); };
  $("#spin-prev").onclick = () => turn(-1); $("#spin-next").onclick = () => turn(1);
  let x0 = null, moved = false;
  susan.addEventListener("click", e => { const s = e.target.closest(".seat"); if (!s || moved) return; let by = (+s.dataset.seat - spin) % 6; if (by > 3) by -= 6; if (by < -3) by += 6; if (by) turn(by); });
  susan.addEventListener("pointerdown", e => { x0 = [e.clientX, e.clientY]; moved = false; });
  addEventListener("pointerup", e => { if (!x0) return; const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null; const m = innerWidth < 900 ? dx : dy; if (Math.abs(m) > 36) { moved = true; turn(m < 0 ? 1 : -1); } });
  if (!calm) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); auto = setInterval(() => { if (!document.hidden && !$("#table").matches(":hover,:focus-within")) go(1); }, 3600); } }, { threshold: .4 }).observe(susan);
}

// ---------- Home: Lunar New Year and the fortune cookie ----------
function renderNewYear() {
  if (!$("#newyear")) return;
  const today = nyNow().date, y = LUNAR.find(([d]) => d >= today); if (!y) { $("#newyear").hidden = true; return; }
  const days = Math.round((Date.parse(y[0]) - Date.parse(today)) / 864e5), z = ZODIAC.find(a => a[0] === y[1]);
  $("#lny-days").textContent = days || z[1]; $("#lny-t").textContent = T(days ? "lny_t" : "lny_today");
  $("#lny-sub").textContent = T("lny_year", { date: new Intl.DateTimeFormat(LANG, { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(y[0])), a: z[3][LANGS.indexOf(LANG)] });
}
let fortune = -1;
const slip = () => { if ($("#slip") && fortune >= 0) { $("#slip").textContent = FORTUNES[LANG][fortune]; $("#cookie-label").textContent = T("cookie_again"); } };
if ($("#cookie")) $("#cookie").onclick = () => {
  let n; do n = Math.floor(Math.random() * FORTUNES.en.length); while (n === fortune); fortune = n;
  const f = $("#fortune"); f.classList.remove("cracked"); void f.offsetWidth; f.classList.add("cracked"); slip();
  if (calm) return;
  const c = $("#cookie svg").getBoundingClientRect();
  for (let i = 0; i < 34; i++) {
    const p = document.createElement("i"), a = Math.random() * 6.28, r = 90 + Math.random() * 190; p.className = "bit"; p.style.cssText = `left:${c.left + c.width / 2}px;top:${c.top + c.height / 2}px;background:${["#ffc53d", "#f5402f", "#fff0b8", "#0f9a72"][i % 4]}`;
    document.body.append(p);
    p.animate([{ transform: "none" }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 80}px) rotate(${r * 3}deg)`, offset: .4 }, { transform: `translate(${Math.cos(a) * r * 1.3}px,${Math.sin(a) * r + 260}px) rotate(${r * 7}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.2,.6,.4,1)" }).onfinish = () => p.remove();
  }
};

// ---------- About: Chinese zodiac ----------
let sign = null;
function renderZodiac() {
  const grid = $("#zod-grid"); if (!grid) return;
  const L = LANGS.indexOf(LANG), today = nyNow().date, next = LUNAR.findIndex(([d]) => d > today);
  const nextSign = next < 0 ? 0 : ZODIAC.findIndex(z => z[0] === LUNAR[next][1]), now = (nextSign + 11) % 12, nowYear = next < 0 ? 2032 : +LUNAR[next][0].slice(0, 4) - 1;
  if (sign == null) sign = now;
  grid.innerHTML = ZODIAC.map((z, i) => `<button type="button" data-sign="${i}" aria-pressed="${i === sign}"><span lang="zh">${z[1]}</span>${z[3][L] === z[1] ? "" : z[3][L]}${i === now ? `<small>${nowYear}</small>` : i === nextSign ? `<small>${nowYear + 1}</small>` : ""}</button>`).join("");
  const z = ZODIAC[sign], base = 2020 + sign, years = []; for (let y = base - 72; y <= 2031; y += 12) years.push(y);
  $("#zod-card").innerHTML = `<div class="zod-in"><span class="pic" aria-hidden="true">${z[2]}</span><span class="han" lang="zh" aria-hidden="true">${z[1]}</span><h3>${z[3][L]}</h3><p>${z[4][L]}</p><p class="years">${years.join("  ")}</p></div>`;
}
if ($("#zod-grid")) {
  $("#zod-grid").onclick = e => { const b = e.target.closest("[data-sign]"); if (b) { sign = +b.dataset.sign; $("#zod-year").value = ""; renderZodiac(); $(`[data-sign="${sign}"]`).focus(); } };
  $("#zod-year").oninput = e => { const y = +e.target.value; if (y >= 1900 && y <= 2043) { sign = ((y - 2020) % 12 + 12) % 12; renderZodiac(); } };
}

// ---------- Notice, navigation, language ----------
function renderNotice() { const n = $("#notice"), on = NOTICE && nyNow().date <= NOTICE.until; n.hidden = !on; if (on) n.textContent = NOTICE.text[LANG] || NOTICE.text.en; document.documentElement.style.setProperty("--notice", n.offsetHeight + "px"); }
$("#nav-toggle").onclick = e => { const open = document.body.classList.toggle("nav-open"); e.currentTarget.setAttribute("aria-expanded", open); };
$("#lang").onchange = e => { LANG = e.target.value; store.set("gw_lang", LANG); applyLang(); };
function applyLang() {
  document.documentElement.lang = LANG; $("#lang").value = LANG; document.title = T("title_" + document.body.dataset.page);
  $$("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  $$("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", T(el.dataset.i18nLabel)));
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = T(el.dataset.i18nPh); });
  if ($("#map")) $("#map").title = T("map_title");
  renderNotice(); renderHours(); renderMenu(); renderTable(); renderNewYear(); slip(); renderZodiac(); renderCart();
  if (drawer.open) show(pane);
  document.dispatchEvent(new Event("langchange"));
}

// ---------- Plates roll in as they come into view ----------
const plateIO = calm || !("IntersectionObserver" in window) ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); plateIO.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
function arrive() { if (plateIO) $$(".plate:not(.roll), .steps img:not(.roll), .hours tr:not(.roll)").forEach(p => { p.classList.add("roll"); plateIO.observe(p); }); }

// ---------- Chat assistant ----------
(() => {
  const box = $("#chat"), log = $("#log"), input = $("#chat-in"), btn = $("#chat-btn"), past = [];
  const add = (who, text) => { const p = document.createElement("p"); p.className = who; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  const toggle = open => { box.hidden = !open; btn.setAttribute("aria-expanded", open); if (open) { if (!log.children.length) add("bot", T("chat_hi")); input.focus(); } else btn.focus(); };
  btn.onclick = () => toggle(box.hidden); $("#chat-x").onclick = () => toggle(false);
  box.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
  $("#chat-form").addEventListener("submit", async e => {
    e.preventDefault(); const text = input.value.trim(); if (!text) return;
    input.value = ""; add("me", text); past.push({ role: "user", content: text });
    const wait = add("bot wait", "…");
    try {
      const r = await fetch(CHAT_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: past.slice(-12) }) });
      const { reply } = await r.json(); if (!reply) throw new Error("empty reply");
      wait.textContent = reply; past.push({ role: "assistant", content: reply });
    } catch { wait.textContent = T("chat_fail"); past.pop(); }
    wait.classList.remove("wait"); log.scrollTop = log.scrollHeight;
  });
})();

$("#year").textContent = new Date().getFullYear();
renderTable(true);
applyLang();
arrive();
if (location.hash && $("#menu")) { const s = document.getElementById(location.hash.slice(1)); if (s) s.scrollIntoView(); }
