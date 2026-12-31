// The dish window, the "added to your cart" message and the kitchen on the home page. Styles are in css/dish.css.
// Uses the menu, cart and wording from site.js, and the pictures from 3d.js.
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FAV_TEXT = { "Sweet & Sour Chicken": "fav_1", "General Tso's Chicken": "fav_2", "Kung Po Chicken": "fav_3", "House Special Fried Rice": "fav_4" };
  const LARGE = { rice: "dishRice", cookie: "cookie" }; // the other small pictures have a large one with an L at the end of the name

  // ---------- The window ----------
  const box = document.createElement("div");
  box.className = "overlay";
  box.id = "dish-modal";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "dish-title");
  box.innerHTML = `<div class="panel dish-panel">
    <button class="close" type="button" data-dish-close>&times;</button>
    <div class="dish-stage"><i></i><i></i><i></i><span class="dish-pic" aria-hidden="true"></span><small></small></div>
    <div class="dish-info">
      <h2 id="dish-title"></h2>
      <p class="dish-other"></p>
      <p class="dish-desc"></p>
      <div class="dish-sizes" role="radiogroup"></div>
      <div class="dish-buy">
        <div class="qty"><button type="button" data-step="-1">&minus;</button><strong aria-live="polite"></strong><button type="button" data-step="1">+</button></div>
        <button class="btn fav-add" type="button" id="dish-add"></button>
      </div>
      <p class="dish-ready"></p>
      <button class="dish-where" type="button"></button>
    </div>
  </div>`;
  document.body.append(box);
  const $ = q => box.querySelector(q);
  let now = null; // { name, picks, pick, qty }

  // Every way this dish can be ordered: small or large, and as a combination platter
  function ways(name) {
    const find = combo => Object.keys(MENU).filter(k => (k === "combos") === combo).flatMap(k => MENU[k]).flatMap(sec => sec.items.map(i => [i, sec])).find(([i]) => i[0] === name);
    const alone = find(false), platter = find(true), list = [];
    if (alone) {
      const [[, price, desc], sec] = alone, it = { name, price: parseFloat(price), plus: String(price).includes("+"), combo: false };
      const note = sec.note && T(sec.note);
      if (it.plus) [false, true].forEach(large => list.push({ it, large, label: () => sizeName(it, large), price: large ? LARGE_PRICE[name] : it.price, note, desc }));
      else list.push({ it, large: false, label: () => T("dish_alone"), price: it.price, note, desc });
    }
    if (platter) list.push({ it: { name, price: parseFloat(platter[0][1]), plus: false, combo: true }, large: false, label: () => T("dish_combo"), price: parseFloat(platter[0][1]), note: T("note_combo"), desc: platter[0][2] || (alone && alone[0][2]) });
    return list;
  }
  function draw() {
    const { name, picks, pick, qty } = now, way = picks[pick], text = way.desc ? N(way.desc) : FAV_TEXT[name] ? T(FAV_TEXT[name]) : "";
    $("#dish-title").textContent = N(name);
    // The name on the restaurant's own menu: Chinese for most guests, English for guests reading Chinese
    const other = LANG === "zh" ? name : (NAME[name] || [])[0] || "";
    $(".dish-other").textContent = other;
    $(".dish-other").lang = LANG === "zh" ? "en" : "zh";
    $(".dish-desc").textContent = [text && (/[.。!]$/.test(text) ? text : text + "."), way.note].filter(Boolean).join(" ");
    $(".dish-stage small").textContent = T("dish_note");
    $(".dish-sizes").hidden = picks.length < 2;
    $(".dish-sizes").setAttribute("aria-label", T("size"));
    $(".dish-sizes").innerHTML = picks.length < 2 ? "" : picks.map((w, i) => `<label><input type="radio" name="dish-way" value="${i}"${i === pick ? " checked" : ""}><span>${esc(w.label())}</span><b>${money(w.price)}</b></label>`).join("");
    count();
    $("[data-step='-1']").setAttribute("aria-label", T("remove_one"));
    $("[data-step='1']").setAttribute("aria-label", T("add_one"));
    $("[data-dish-close]").setAttribute("aria-label", T("close"));
    $(".dish-ready").textContent = readyText();
    $(".dish-where").textContent = T("dish_see");
  }
  function count() {
    $(".qty strong").textContent = now.qty;
    $("[data-step='-1']").disabled = now.qty < 2;
    $("[data-step='1']").disabled = now.qty > 19;
    $("#dish-add").textContent = `${T("add_cart")} · ${money(now.picks[now.pick].price * now.qty)}`;
  }
  window.openDish = function (name, combo) {
    const picks = ways(name);
    if (!picks.length) return;
    now = { name, picks, pick: combo ? picks.length - 1 : 0, qty: 1 };
    draw();
    const pic = $(".dish-pic"), film = pictureOf(name);
    pic.textContent = "";
    if (window.film3d) film3d(pic, LARGE[film] || (/^dish/.test(film) ? film : film + "L"));
    openModal("dish-modal");
    box.scrollTop = 0;
  };
  box.addEventListener("change", e => {
    if (e.target.name !== "dish-way") return;
    now.pick = Number(e.target.value);
    const at = now.pick;
    draw();
    box.querySelectorAll("[name=dish-way]")[at].focus();
  });
  document.addEventListener("langchange", () => { if (now && box.classList.contains("open")) draw(); });

  // This runs after the click has sent the coin flying from the button, so the button is still in its place then
  document.addEventListener("click", e => {
    if (!e.target.closest) return;
    const step = e.target.closest("#dish-modal [data-step]");
    if (step) { now.qty = Math.max(1, Math.min(20, now.qty + Number(step.dataset.step))); count(); return; }
    if (e.target.closest("#dish-add")) {
      const way = now.picks[now.pick];
      closeModal("dish-modal");
      addItem(way.it, now.qty, way.large);
      return;
    }
    if (e.target === box || e.target.closest("[data-dish-close]")) { closeModal("dish-modal"); return; }
    if (e.target.closest(".dish-where")) {
      closeModal("dish-modal");
      if (document.getElementById("menu-grid")) showDish(now.name); else location.href = "menu.html?show=" + encodeURIComponent(now.name);
      return;
    }
    // Popular cards and rows of the menu. The + and "Add to cart" buttons keep adding right away.
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const card = e.target.closest(".fav-card"), row = e.target.closest("#menu-grid .item");
    if (card && !e.target.closest("button")) {
      e.preventDefault();
      openDish(card.querySelector("[data-dish-name]").dataset.dishName);
    } else if (row && !e.target.closest(".add-btn") && !String(getSelection())) {
      openDish(row.dataset.dish, ITEMS[row.querySelector(".add-btn").dataset.idx].combo);
    }
  });

  // ---------- "Added to your cart" ----------
  const toast = document.createElement("div");
  toast.className = "added";
  toast.innerHTML = `<span role="status"></span><button type="button" data-undo></button><button type="button" data-view></button>`;
  document.body.append(toast);
  let last = null, timer = 0;
  const hide = () => { toast.classList.remove("show"); last = null; };
  const wait = () => { clearTimeout(timer); timer = setTimeout(hide, 5000); };
  document.addEventListener("cartadd", e => {
    if (document.querySelector(".overlay.open")) return; // the open cart already shows it
    const it = e.detail, same = last && toast.classList.contains("show") && last.name === it.name && last.combo === it.combo && last.large === it.large;
    last = { ...it, qty: it.qty + (same ? last.qty : 0) };
    const size = it.large || (dishByName(it.name) || {}).plus && !it.combo ? `, ${sizeName(it, it.large)}` : it.combo ? ` (${T("combo")})` : "";
    toast.querySelector("span").textContent = T("added", { n: `${last.qty} × ${N(it.name)}${size}` });
    toast.querySelector("[data-undo]").textContent = T("undo");
    toast.querySelector("[data-view]").textContent = T("view_cart");
    toast.classList.add("show");
    wait();
  });
  toast.addEventListener("pointerenter", () => clearTimeout(timer));
  toast.addEventListener("focusin", () => clearTimeout(timer));
  toast.addEventListener("pointerleave", wait);
  toast.addEventListener("focusout", wait);
  toast.addEventListener("click", e => {
    if (e.target.matches("[data-undo]") && last) { takeBack(last); hide(); }
    if (e.target.matches("[data-view]")) { hide(); openModal("cart-modal"); }
  });

  // ---------- The wok over the fire ----------
  const stove = document.getElementById("stove");
  if (stove && window.film3d) {
    stove.innerHTML = '<span class="stove-glow"></span><span class="stove-fire"></span><span class="stove-iron"></span><span class="stove-wok"></span>' + (calm ? "" : '<span class="embers">' + "<i></i>".repeat(12) + "</span>");
    film3d(stove.querySelector(".stove-fire"), "fire");
    film3d(stove.querySelector(".stove-wok"), "wokL");
    stove.querySelectorAll(".embers i").forEach((i, n) => { i.style.cssText = `left:${18 + (n * 37) % 62}%;animation-duration:${2.6 + (n * 7) % 5 * .5}s;animation-delay:-${(n * 1.3) % 4}s`; });
    // A press tosses it faster, over a bigger fire
    let slow = 0;
    const pace = rate => stove.querySelectorAll("em").forEach(em => em.getAnimations().forEach(a => { a.playbackRate = rate; }));
    stove.addEventListener("click", () => {
      if (calm) return;
      stove.classList.add("hot");
      pace(2.4);
      clearTimeout(slow);
      slow = setTimeout(() => { stove.classList.remove("hot"); pace(1); }, 2200);
    });
  } else if (stove) stove.remove();
})();
