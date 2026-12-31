// Reads the opening hours, the menu, the wording and every page, and says in plain words what is wrong and where.
// GitHub runs it after every change. To run it yourself: node checks/check.mjs
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const read = file => readFileSync(ROOT + file, "utf8");
const list = (folder, end) => readdirSync(ROOT + folder).filter(f => f.endsWith(end)).map(f => folder + f);
const problems = [];

// "place" is where in the file the mistake is, as a number of characters from the start
function wrong(file, text, place = -1) {
  problems.push({ file, text, line: place < 0 ? 0 : read(file).slice(0, place).split("\n").length });
}
// The place of a piece of text, looking from another piece of text onwards
const find = (file, text, from = "") => read(file).indexOf(text, Math.max(0, read(file).indexOf(from)));

// The site's own files are plain scripts. This runs one, or a part of it, and returns the lists named in "names".
function load(file, names, part = code => code) {
  try {
    new Script(read(file), { filename: file }); // finds typing mistakes anywhere in the file
    return new Script(`${part(read(file))}\n;({ ${names} })`, { filename: file }).runInNewContext();
  } catch (err) {
    const line = Number(new RegExp(`${file}:(\\d+)`).exec(err.stack)?.[1] || 0);
    problems.push({ file, line, text: `there is a typing mistake here or just above, such as a missing comma or quote, so the website cannot read this file. (${err.message})` });
    return null;
  }
}

// ---------- Opening hours ----------
const HOURS_FILE = "js/hours.js", EARLY = 5 * 60; // nobody opens before 5 AM or closes later than that
const hours = load(HOURS_FILE, "HOURS")?.HOURS;
// "9:30 PM" or "21:30" to minutes after midnight, read the same way as in js/site.js
function minutes(text) {
  const m = /^\s*(\d{1,2})(?::(\d\d))?\s*([ap])?\.?m?\.?\s*$/i.exec(text);
  if (!m) return NaN;
  const h = m[3] ? m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0) : Number(m[1]);
  return h > 24 || m[2] > 59 ? NaN : h * 60 + Number(m[2] || 0);
}
function rightHours(h) {
  if (!Array.isArray(h) || h.length !== 2) return false;
  const [open, close] = h.map(minutes);
  return open >= EARLY && (close > open || close <= EARLY); // closing after midnight is fine
}
if (hours) {
  const before = problems.length;
  for (const day of ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]) {
    if (hours[day] === undefined) wrong(HOURS_FILE, `${day} is missing. For a day off, write null.`);
    else if (hours[day] !== null && !rightHours(hours[day])) {
      wrong(HOURS_FILE, `${day} should look like ["11:00 AM", "9:30 PM"], with the opening time first. Now it is ${JSON.stringify(hours[day])}. Check AM and PM too.`, find(HOURS_FILE, day, "HOURS ="));
    }
  }
  // The chat assistant reads this file in a stricter way, see openingHours in backend/chat-worker.js
  if (problems.length === before) try {
    const days = JSON.parse(read(HOURS_FILE).match(/HOURS\s*=\s*(\{[\s\S]*?\})/)[1].replace(/,(\s*\})/, "$1"));
    if (Object.keys(days).length !== 7) throw new Error("not seven days");
  } catch {
    wrong(HOURS_FILE, `the website can read the hours, but the chat assistant cannot. Put every day and time in "double quotes", and write no notes between { and }.`, find(HOURS_FILE, "HOURS ="));
  }
}

// ---------- Menu ----------
const SITE = "js/site.js", IN = { en: "English", zh: "Chinese", es: "Spanish", fr: "French" }, LANGUAGES = Object.keys(IN);
// Everything above "const CART" is lists. Below it the file needs a browser, so only two more lists are taken from there.
const site = load(SITE, "I18N, MORE_TEXT, NAME, NAME_FR, MENU, LARGE_PRICE, DELIVERY_FEE, DELIVERY_MIN, EXTRAS, PICTURES", code =>
  [code.split("\nconst CART")[0], ...code.match(/^const (?:EXTRAS|PICTURES) = \[[\s\S]*?\];/gm) || []].join("\n"));
const dishes = new Set(), platters = new Set(), hasText = key => !site || key in site.I18N.en;
const and = words => words.join(", ").replace(/, ([^,]*)$/, " and $1");

if (site) {
  const { MENU, LARGE_PRICE, NAME, NAME_FR, EXTRAS, PICTURES } = site, translated = new Set();
  for (const [tab, sections] of Object.entries(MENU)) for (const section of sections) {
    const here = text => find(SITE, text, `title: "${section.title}"`), seen = tab === "combos" ? platters : dishes;
    for (const key of [section.title, section.note]) if (key && !hasText(key)) wrong(SITE, `a part of the menu uses the text "${key}", which is not in I18N.`, here(`"${key}"`));
    section.items.forEach((item, i) => {
      if (!Array.isArray(item)) { // two dishes with no comma between them
        const last = section.items[i - 1]?.[0];
        return wrong(SITE, `a comma is missing between two dishes${last ? ` after "${last}"` : ` at the start of "${section.title}"`}.`, here(last ? `["${last}"` : ""));
      }
      const [name, price, about] = item, place = here(`["${name}"`), small = parseFloat(price), large = LARGE_PRICE[name], plus = /\+$/.test(price);
      if (seen.has(name)) wrong(SITE, `"${name}" is on the menu twice. Give each dish its own name.`, place);
      seen.add(name);
      if (typeof price !== "string" || !/^\d+\.\d\d\+?$/.test(price)) wrong(SITE, `the price of "${name}" should look like "12.85", or "12.85+" if there is a larger size. Now it is ${JSON.stringify(price) || "missing"}.`, place);
      else if (small > 100) wrong(SITE, `"${name}" costs $${price}. Is the point in the right place?`, place);
      else if (tab === "combos") { if (plus) wrong(SITE, `"${name}" is a combination platter, and those come in one size. Remove the + from its price.`, place); }
      else if (plus && large === undefined) wrong(SITE, `"${name}" has a + for a larger size, but no price in LARGE_PRICE.`, place);
      else if (plus && !(large > small && large <= 100)) wrong(SITE, `the larger size of "${name}" costs ${large} in LARGE_PRICE. It should be a number above ${small}, without quotes.`, find(SITE, `"${name}"`, "const LARGE_PRICE"));
      else if (!plus && large !== undefined) wrong(SITE, `"${name}" has a price in LARGE_PRICE, but no + after its price in MENU, so guests cannot choose the larger size.`, place);
      for (const text of [name, about]) if (text && !translated.has(text)) {
        const missing = LANGUAGES.slice(1).filter((l, n) => !(l === "fr" ? NAME_FR[text] : NAME[text]?.[n]));
        if (missing.length) wrong(SITE, `"${text}" is not translated into ${and(missing.map(l => IN[l]))}. Chinese and Spanish go in NAME, French in NAME_FR.`, place);
        translated.add(text);
      }
    });
  }
  for (const name of EXTRAS) if (!dishes.has(name)) wrong(SITE, `EXTRAS offers "${name}" in the cart, but it is not on the menu.`, find(SITE, "const EXTRAS"));
  for (const [, name] of PICTURES) if (!existsSync(`${ROOT}images/3d/${name}.webp`)) wrong(SITE, `PICTURES uses a picture that does not exist: images/3d/${name}.webp`, find(SITE, `"${name}"`, "const PICTURES"));
}

// ---------- Wording ----------
// What has to be the same in every language: {blanks}, dollar amounts and the phone number
const facts = text => (text.match(/\{\w+\}|\$\d[\d.]*\d|\$\d|\d[\d.]*\s?\$|\d{3}[-\u2011]\d{4}/g) || []).map(f => /\d\s?\$/.test(f) ? "$" + parseFloat(f) : f.replace("\u2011", "-"));
if (site) {
  const { I18N, MORE_TEXT, DELIVERY_FEE, DELIVERY_MIN } = site, place = (key, l = "en") => find(SITE, ` ${key}: `, `\n  ${l}: {`);
  for (const key of new Set(LANGUAGES.flatMap(l => Object.keys(I18N[l])))) {
    if (MORE_TEXT[key] && MORE_TEXT[key].length !== 4) { wrong(SITE, `"${key}" needs four texts, in English, Chinese, Spanish and French. It has ${MORE_TEXT[key].length}.`, place(key)); continue; }
    const missing = LANGUAGES.filter(l => typeof I18N[l][key] !== "string" || !I18N[l][key]);
    if (missing.length) { wrong(SITE, `the text "${key}" is missing in ${and(missing.map(l => IN[l]))}.`, LANGUAGES.map(l => place(key, l)).find(p => p >= 0)); continue; }
    const english = facts(I18N.en[key]);
    for (const l of LANGUAGES.slice(1)) {
      const other = facts(I18N[l][key]), lost = english.filter(f => !other.includes(f)), extra = other.filter(f => !english.includes(f));
      if (lost.length || extra.length) wrong(SITE, `the text "${key}" in ${IN[l]} should have ${lost.length ? and(lost) + ", as in English" : "the same as in English"}${extra.length ? `, not ${and(extra)}` : ""}.`, place(key, l));
    }
  }
  for (const key of ["menu_foot", "a1"]) for (const [name, amount] of Object.entries({ DELIVERY_FEE, DELIVERY_MIN })) {
    if (I18N.en[key] && !facts(I18N.en[key]).includes("$" + amount)) wrong(SITE, `${name} is $${amount}, but the text "${key}" does not say so.`, place(key));
  }
}

// ---------- The other scripts, and the pictures in the styles ----------
for (const file of list("js/", ".js")) {
  const code = read(file);
  if (![HOURS_FILE, SITE, "js/3d.js"].includes(file)) load(file, "", () => ""); // those three are read on their own
  for (const m of code.matchAll(/\bT\(\s*["'](\w+)["']\s*[,)]/g)) if (!hasText(m[1])) wrong(file, `the text "${m[1]}" is not in I18N or MORE_TEXT in ${SITE}.`, m.index);
}
const films = load("js/3d.js", "FILMS", code => /var FILMS = \{[\s\S]*?\n {2}\};/.exec(code)?.[0])?.FILMS;
for (const name in films) if (!existsSync(`${ROOT}images/3d/${name}.webp`)) wrong("js/3d.js", `this picture does not exist: images/3d/${name}.webp`, find("js/3d.js", ` ${name}: [`));
for (const file of list("css/", ".css")) for (const m of read(file).matchAll(/url\(["']?(?!data:|https?:|#)([^"')]+)/g)) {
  if (!existsSync(`${ROOT}css/${m[1].split(/[?#]/)[0]}`)) wrong(file, `this picture does not exist: ${m[1]}`, m.index);
}

// ---------- Pages ----------
const HOME = "https://achillesthe300.github.io/Golden-Wok-Website/", pages = list("", ".html");
const plain = text => text.replace(/&amp;/g, "&");
for (const page of pages) {
  const html = read(page);
  for (const m of html.matchAll(/\sdata-i18n(?:-label|-hint)?="([^"]*)"/g)) if (!hasText(m[1])) wrong(page, `the text "${m[1]}" is not in I18N or MORE_TEXT in ${SITE}.`, m.index);
  for (const m of html.matchAll(/\sdata-(?:add|price|dish-name)="([^"]*)"/g)) if (site && !dishes.has(plain(m[1]))) wrong(page, `"${plain(m[1])}" is not on the menu in ${SITE}.`, m.index);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { wrong(page, "there is a typing mistake in the details for Google, and it stops the whole page from working.", m.index); }
  }
  for (const m of html.matchAll(/\s(href|src|content)="([^"]+)"/g)) {
    const link = plain(m[2]).replace(HOME, "");
    if (/^(https?:|tel:|mailto:|data:)/.test(link) || (m[1] === "content" && !m[2].startsWith(HOME))) continue;
    const [, path, query, part] = /^([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/.exec(link), file = path || page;
    const search = new URLSearchParams(query), dish = search.get("dish") || search.get("show");
    if (!existsSync(ROOT + file)) wrong(page, `this link or picture leads nowhere: ${link}`, m.index);
    else if (part && file.endsWith(".html") && !read(file).includes(` id="${part}"`)) wrong(page, `the link ${link} leads to a part of ${file} that does not exist.`, m.index);
    else if (dish && site && !dishes.has(dish) && !platters.has(dish)) wrong(page, `the link ${link} opens "${dish}", which is not on the menu.`, m.index);
  }
}

if (problems.length) {
  console.log(`Found ${problems.length} thing${problems.length === 1 ? "" : "s"} to fix:\n`);
  for (const { file, line, text } of problems) {
    const full = `${file}${line ? `, line ${line}` : ""}: ${text}`;
    console.log(process.env.GITHUB_ACTIONS ? `::error file=${file}${line ? `,line=${line}` : ""}::${full.replace(/%/g, "%25")}` : `  ${full}`);
  }
  process.exit(1);
}
console.log(`All good: ${dishes.size + platters.size} dishes, ${Object.keys(site.I18N.en).length} texts in four languages, ${pages.length} pages.`);
