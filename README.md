# Golden Wok Website

**Live site:** https://achillesthe300.github.io/Golden-Wok-Website/

![Golden Wok website preview](preview.jpg)

Website for Golden Wok, a Chinese restaurant at 3101 Richmond Road, Suite 302, Lexington, KY 40509.

- Phone: (859) 266-0538
- Cuisines: Szechuan, Hunan, Mandarin and New York style
- Languages: English, 中文 (Chinese), Español and Français, switchable from the header

## What's on the page

- Hero with live open/closed status (Eastern Time)
- About and cuisine overview
- Full menu with category tabs and an add-to-cart flow
- Hours, location and directions
- Map, gallery placeholders and FAQ
- Reviews section linking to Google and Yelp
- AI chat assistant (answers questions about hours, menu and ordering)
- Lunar New Year countdown and fortune cookie under the hero

Ordering and payment happen on the restaurant's online ordering site (goldenwoklexington.com). This page does not collect card details.

## Running it locally

The site is a single self-contained `index.html` file with inline CSS and JavaScript. Open it in a browser, or serve the folder with any static server.

The site is also built with Jekyll through the GitHub Actions workflow in `.github/workflows/jekyll-docker.yml`.

## Updating

- Menu items and prices live in the `MENU` object in the script.
- Translations live in the `I18N` object, with separate `en`, `zh` and `es` entries.
- Item name translations live in the `NAME` object.
- Hours are listed in the `HOURS` array and in the JSON-LD block in the `<head>`. Keep them in sync.
- Gallery tiles are placeholders. Replace them with real photos.

## Full source (`index.html`)

````html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Golden Wok - Website Preview</title>
<meta name="description" content="Golden Wok Chinese Restaurant in Lexington, KY. Szechuan, Hunan, Mandarin and NY-style dishes, cooked to order. Pickup and delivery. English, 中文, Español.">
<meta property="og:title" content="Golden Wok | Lexington, KY">
<meta property="og:description" content="Szechuan, Hunan, Mandarin and New York style Chinese food, cooked to order. Order pickup or delivery.">
<meta property="og:type" content="restaurant">
<meta name="theme-color" content="#b3171c">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Golden Wok",
  "servesCuisine": ["Chinese", "Szechuan", "Hunan", "Mandarin"],
  "telephone": "+1-859-266-0538",
  "address": { "@type": "PostalAddress", "streetAddress": "3101 Richmond Road, Suite 302", "addressLocality": "Lexington", "addressRegion": "KY", "postalCode": "40509", "addressCountry": "US" },
  "hasMenu": "https://www.goldenwoklexington.com/menu",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday","Wednesday","Thursday","Sunday"], "opens": "11:00", "closes": "21:30" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday","Saturday"], "opens": "11:00", "closes": "22:00" }
  ],
  "acceptsReservations": false
}
</script>
<style>

  :root {
    --red: #b3171c;
    --red-dark: #7d0f13;
    --gold: #e6b325;
    --gold-soft: #f8edc8;
    --ink: #2a1b12;
    --muted: #6d5a4e;
    --paper: #fffaf2;
    --card: #ffffff;
    --line: #ecdcc4;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: "Georgia", "Times New Roman", serif;
    color: var(--ink);
    background: var(--paper);
    line-height: 1.6;
  }
  h1, h2, h3 { font-family: "Trebuchet MS", "Helvetica Neue", Arial, sans-serif; margin: 0; }
  a { color: var(--red); }
  .wrap { max-width: 1100px; margin: 0 auto; padding: 0 20px; }

  /* Header */
  header.site {
    background: var(--red-dark);
    color: #fff;
    position: sticky; top: 0; z-index: 50;
    box-shadow: 0 2px 10px rgba(0,0,0,.25);
  }
  header.site .wrap {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 12px; padding-bottom: 12px; gap: 16px; flex-wrap: wrap;
  }
  .brand { font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; font-size: 1.4rem; letter-spacing: .5px; color: #fff; text-decoration: none; }
  .brand span { color: var(--gold); }
  nav a {
    color: #fff; text-decoration: none; margin-left: 18px;
    font-family: "Trebuchet MS", Arial, sans-serif; font-size: .95rem; text-transform: uppercase; letter-spacing: 1px;
  }
  nav a:hover { color: var(--gold); }
  .btn {
    display: inline-block; background: var(--gold); color: var(--ink);
    padding: 12px 26px; border-radius: 999px; font-family: "Trebuchet MS", Arial, sans-serif;
    font-weight: 700; text-decoration: none; letter-spacing: .5px; border: 2px solid var(--gold);
  }
  .btn:hover { background: #f3c94a; }
  .btn.ghost { background: transparent; color: #fff; border-color: #fff; }
  .btn.ghost:hover { background: rgba(255,255,255,.12); }

  /* Hero */
  .hero {
    position: relative;
    background:
      radial-gradient(circle at 20% 20%, rgba(230,179,37,.25), transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(230,179,37,.18), transparent 45%),
      linear-gradient(135deg, var(--red) 0%, var(--red-dark) 100%);
    color: #fff; text-align: center; padding: 110px 20px 120px;
  }
  .hero .kicker { font-family: "Trebuchet MS", Arial, sans-serif; letter-spacing: 4px; text-transform: uppercase; color: var(--gold); font-size: .9rem; }
  .hero h1 { font-size: clamp(2.6rem, 6vw, 4.4rem); margin: 12px 0 10px; font-weight: 800; }
  .hero p { max-width: 640px; margin: 0 auto 28px; font-size: 1.15rem; opacity: .95; }
  .hero .actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .hero .seal {
    width: 90px; height: 90px; margin: 0 auto 18px; border-radius: 50%;
    border: 3px solid var(--gold); display: flex; align-items: center; justify-content: center;
    font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; color: var(--gold); font-size: 1.6rem;
  }

  /* Sections */
  section { padding: 70px 0; }
  section.alt { background: var(--gold-soft); }
  .eyebrow { font-family: "Trebuchet MS", Arial, sans-serif; color: var(--red); text-transform: uppercase; letter-spacing: 3px; font-size: .85rem; font-weight: 700; }
  .section-title { font-size: clamp(1.9rem, 4vw, 2.6rem); font-weight: 800; margin: 6px 0 14px; }
  .lead { color: var(--muted); max-width: 720px; margin: 0 0 30px; font-size: 1.05rem; }

  /* About */
  .about-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; }
  .about-grid p { margin: 0 0 14px; font-size: 1.05rem; }
  .pillars { display: grid; gap: 14px; }
  .pillar { background: var(--card); border: 1px solid var(--line); border-left: 5px solid var(--red); border-radius: 10px; padding: 18px 20px; }
  .pillar h3 { font-size: 1.05rem; margin-bottom: 4px; }
  .pillar p { margin: 0; color: var(--muted); font-size: .98rem; }

  /* Cuisines */
  .cuisines { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 10px; }
  .cuisine { background: var(--card); border-radius: 12px; padding: 22px 18px; border: 1px solid var(--line); text-align: center; }
  .cuisine .glyph { font-size: 2rem; color: var(--red); font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; }
  .cuisine h3 { font-size: 1.05rem; margin: 6px 0 4px; }
  .cuisine p { margin: 0; color: var(--muted); font-size: .92rem; }

  /* Menu */
  .menu-tabs { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 28px; }
  .menu-tabs button {
    background: var(--card); border: 2px solid var(--line); color: var(--ink);
    padding: 9px 18px; border-radius: 999px; cursor: pointer;
    font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; font-size: .92rem;
  }
  .menu-tabs button.active, .menu-tabs button:hover { background: var(--red); border-color: var(--red); color: #fff; }
  .menu-grid { display: block; columns: 330px; column-gap: 18px; }
  .menu-grid .menu-card { display: inline-block; width: 100%; margin: 0 0 18px; break-inside: avoid; vertical-align: top; }
  .menu-card { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 20px 22px; }
  .menu-card h3 { font-size: 1.1rem; color: var(--red-dark); border-bottom: 2px solid var(--gold); padding-bottom: 8px; margin-bottom: 8px; }
  .menu-card .note { font-size: .88rem; color: var(--muted); margin: -2px 0 10px; font-style: italic; }
  .item { display: flex; justify-content: space-between; gap: 12px; padding: 6px 0; border-bottom: 1px dotted var(--line); font-size: .98rem; }
  .item:last-child { border-bottom: 0; }
  .item .name { flex: 1; }
  .item .desc { display: block; font-size: .85rem; color: var(--muted); font-style: italic; }
  .item .price { font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; white-space: nowrap; }
  .menu-foot { margin-top: 24px; font-size: .92rem; color: var(--muted); }
  .hidden { display: none !important; }

  /* Hours & location */
  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 28px; }
  .card h3 { font-size: 1.3rem; margin-bottom: 14px; color: var(--red-dark); }
  table.hours { width: 100%; border-collapse: collapse; font-size: 1rem; }
  table.hours td { padding: 8px 4px; border-bottom: 1px dotted var(--line); }
  table.hours td:last-child { text-align: right; font-family: "Trebuchet MS", Arial, sans-serif; }
  table.hours tr.today td { font-weight: 700; color: var(--red); }
  .contact-line { display: flex; gap: 12px; margin: 12px 0; font-size: 1.05rem; }
  .contact-line .ico { width: 26px; text-align: center; color: var(--red); font-weight: 700; font-family: "Trebuchet MS", Arial, sans-serif; }
  .svc { display: inline-block; background: var(--gold-soft); color: var(--ink); border-radius: 999px; padding: 4px 12px; font-size: .88rem; margin: 4px 6px 4px 0; font-family: "Trebuchet MS", Arial, sans-serif; }
  .fine { font-size: .88rem; color: var(--muted); margin-top: 14px; }

  /* Order band */
  .order-band { background: var(--red); color: #fff; text-align: center; padding: 60px 20px; }
  .order-band h2 { font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 800; margin-bottom: 10px; }
  .order-band p { margin: 0 auto 26px; max-width: 620px; opacity: .95; }

  footer { background: var(--ink); color: #d9c9b6; padding: 36px 0; font-size: .95rem; }
  footer .wrap { display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; align-items: center; }
  footer a { color: var(--gold); }
  footer .brand { color: #fff; }
  footer .wrap { display: block; text-align: left; }
  footer .foot-grid { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 28px; }
  footer .foot-col { display: flex; flex-direction: column; gap: 6px; }
  footer .foot-links a { color: #f3e6d0; text-decoration: none; }
  footer .foot-links a:hover { color: var(--gold); }
  footer .foot-hours { font-size: .9rem; color: #cbb9a4; }
   footer .foot-base { margin-top: 30px; padding-top: 18px; border-top: 1px solid rgba(230,179,37,.2); font-size: .85rem; text-align: center; }
  @media (max-width: 640px) {
    footer .foot-grid { grid-template-columns: 1fr 1fr; }
    footer .foot-col:first-child { grid-column: 1 / -1; align-items: center; text-align: center; }
  }

  /* Cart & checkout */
  .add-btn { background: var(--red); color: #fff; border: 0; border-radius: 999px; width: 32px; height: 32px; font-size: 1.2rem; font-weight: 700; cursor: pointer; margin-left: 10px; flex-shrink: 0; }
  .add-btn:hover { background: var(--red-dark); }
  .price-wrap { display: flex; align-items: center; white-space: nowrap; }
  .cart-btn { background: transparent; color: #fff; border: 2px solid #fff; border-radius: 999px; padding: 8px 16px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; cursor: pointer; }
  .cart-btn:hover { border-color: var(--gold); color: var(--gold); }
  .cart-count { background: var(--gold); color: var(--ink); border-radius: 999px; padding: 1px 8px; margin-left: 6px; font-size: .85rem; }
  .overlay { position: fixed; inset: 0; background: rgba(20,10,5,.6); display: none; z-index: 100; align-items: flex-start; justify-content: center; overflow: auto; padding: 40px 16px; }
  .overlay.open { display: flex; }
  .panel { background: #fff; border-radius: 14px; max-width: 560px; width: 100%; padding: 26px 28px; box-shadow: 0 10px 40px rgba(0,0,0,.3); position: relative; }
  .panel h2 { font-size: 1.5rem; margin-bottom: 14px; color: var(--red-dark); }
  .panel .close { position: absolute; top: 10px; right: 14px; background: none; border: 0; font-size: 1.8rem; cursor: pointer; color: var(--muted); line-height: 1; }
  .cart-line { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px dotted var(--line); }
  .qty button { background: var(--gold-soft); border: 1px solid var(--line); width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-weight: 700; }
  .totals { margin-top: 14px; }
  .totals > div { display: flex; justify-content: space-between; padding: 3px 0; }
  .totals .grand { font-weight: 700; font-size: 1.15rem; border-top: 2px solid var(--gold); padding-top: 8px; margin-top: 6px; }
  .form-row { margin-bottom: 14px; }
  .form-row > label, .form-row > .label { display: block; font-family: "Trebuchet MS", Arial, sans-serif; font-size: .9rem; font-weight: 700; margin-bottom: 5px; }
  .form-row input, .form-row select, .form-row textarea { width: 100%; padding: 10px 12px; border: 1px solid var(--line); border-radius: 8px; font: inherit; background: #fff; }
  .radio-row { display: flex; gap: 10px; }
  .radio-row label { flex: 1; border: 2px solid var(--line); border-radius: 10px; padding: 10px; cursor: pointer; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; font-size: .92rem; text-align: center; }
  .radio-row label:has(input:checked) { border-color: var(--red); background: var(--gold-soft); }
  .radio-row input { width: auto; margin-right: 6px; }
  .form-error { color: var(--red); font-weight: 700; margin: 8px 0; display: none; }
  .order-text { width: 100%; height: 180px; font-family: monospace; font-size: .85rem; padding: 10px; border: 1px solid var(--line); border-radius: 8px; }

  /* Responsive */
  @media (max-width: 900px) {
    .cuisines { grid-template-columns: repeat(2, 1fr); }
    .about-grid, .info-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 640px) {
    nav { width: 100%; display: flex; justify-content: center; flex-wrap: wrap; }
    nav a { margin: 6px 10px; font-size: .82rem; }
    header.site .btn { display: none; }
    .menu-grid { columns: 1; }
    .cuisines { grid-template-columns: 1fr 1fr; }
    .hero { padding: 80px 20px 90px; }
  }

  /* ===== Fancy layer ===== */
  :root { --gold-grad: linear-gradient(135deg, #f9de7a 0%, #e6b325 50%, #c8921a 100%); }
  h1, h2, h3, .brand, .cuisine .glyph { font-family: "Playfair Display", Georgia, serif; }
  .brand { font-weight: 800; letter-spacing: 1px; }

  /* Glass header */
  header.site {
    background: rgba(125, 15, 19, .82);
    backdrop-filter: saturate(1.4) blur(10px);
    -webkit-backdrop-filter: saturate(1.4) blur(10px);
    border-bottom: 1px solid rgba(230, 179, 37, .35);
  }
  nav a { position: relative; padding: 4px 0; }
  nav a::after {
    content: ""; position: absolute; left: 0; bottom: -2px; width: 0; height: 2px;
    background: var(--gold); transition: width .3s ease;
  }
  nav a:hover::after { width: 100%; }

  /* Buttons */
  .btn {
    background: var(--gold-grad); border-color: transparent;
    box-shadow: 0 6px 18px rgba(230, 179, 37, .35);
    transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
  }
  .btn:hover { background: var(--gold-grad); transform: translateY(-2px); box-shadow: 0 10px 26px rgba(230, 179, 37, .5); filter: brightness(1.05); }
  .btn.ghost { background: transparent; box-shadow: none; }
  .btn.ghost:hover { background: rgba(255,255,255,.12); transform: translateY(-2px); }
  .btn[disabled] { opacity: .5; cursor: not-allowed; transform: none; box-shadow: none; }
  .add-btn {
    background: var(--gold-grad); color: var(--ink); box-shadow: 0 4px 10px rgba(200, 146, 26, .35);
    transition: transform .15s ease;
  }
  .add-btn:hover { background: var(--gold-grad); transform: scale(1.12); }
  .add-btn:active { transform: scale(.92); }
  .cart-count { display: inline-block; min-width: 22px; text-align: center; }
  .cart-count.bump { animation: bump .45s ease; }
  @keyframes bump { 0% { transform: scale(1); } 40% { transform: scale(1.5); } 100% { transform: scale(1); } }

  /* Hero */
  .hero {
    background:
      radial-gradient(1200px 600px at 10% -10%, rgba(255, 215, 120, .28), transparent 60%),
      radial-gradient(900px 500px at 110% 110%, rgba(230, 179, 37, .22), transparent 60%),
      radial-gradient(circle at 1px 1px, rgba(255, 255, 255, .08) 1px, transparent 0) 0 0 / 22px 22px,
      linear-gradient(160deg, #c51d22 0%, #7d0f13 65%, #4a090c 100%);
    overflow: hidden; isolation: isolate;
    padding: 100px 20px 110px;
  }
  .hero::before, .hero::after {
    content: ""; position: absolute; z-index: -1; border-radius: 50%;
    filter: blur(40px); opacity: .55; animation: float 12s ease-in-out infinite;
  }
  .hero::before { width: 380px; height: 380px; left: -120px; top: 10%; background: radial-gradient(circle, #f7d56a, transparent 70%); }
  .hero::after { width: 460px; height: 460px; right: -140px; bottom: -120px; background: radial-gradient(circle, #e6b325, transparent 70%); animation-delay: -6s; }
  @keyframes float { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(30px, -24px) scale(1.08); } }

  .hero .seal {
    width: 96px; height: 96px; margin-bottom: 18px;
    background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.15), rgba(0,0,0,.15));
    border: 2px solid var(--gold); box-shadow: 0 0 0 8px rgba(230,179,37,.12), 0 0 40px rgba(230,179,37,.35);
    font-size: 2.4rem; color: #f9de7a; font-family: "Playfair Display", serif;
    animation: spin 40s linear infinite;
  }
  .hero .seal span { display: inline-block; animation: spin-back 40s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes spin-back { to { transform: rotate(-360deg); } }

  .hero .kicker {
    display: inline-flex; align-items: center; gap: 12px; font-size: .85rem;
  }
  .hero .kicker::before, .hero .kicker::after {
    content: ""; width: 48px; height: 1px; background: linear-gradient(90deg, transparent, var(--gold));
  }
  .hero .kicker::after { transform: scaleX(-1); }
  .hero h1 {
    font-size: clamp(3rem, 7.5vw, 5.6rem); font-weight: 800; line-height: 1.02; letter-spacing: -.01em;
    background: linear-gradient(90deg, #fff 0%, #f9de7a 25%, #fff 50%, #f9de7a 75%, #fff 100%);
    background-size: 250% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
    animation: shine 7s linear infinite; filter: drop-shadow(0 10px 24px rgba(0,0,0,.25));
  }
  @keyframes shine { to { background-position: 250% center; } }
  .hero p { font-size: 1.2rem; font-style: italic; opacity: .95; max-width: 620px; text-shadow: 0 2px 12px rgba(0,0,0,.25); }

  .open-pill {
    display: inline-flex; align-items: center; gap: 8px; margin: 0 auto 24px;
    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.25);
    padding: 7px 16px; border-radius: 999px; font-family: "Trebuchet MS", Arial, sans-serif;
    font-size: .9rem; letter-spacing: .5px; backdrop-filter: blur(6px);
  }
  .open-pill .dot { width: 9px; height: 9px; border-radius: 50%; background: #5be37a; box-shadow: 0 0 0 0 rgba(91,227,122,.7); animation: pulse 2s infinite; }
  .open-pill.closed .dot { background: #ff7b7b; box-shadow: none; animation: none; }
  @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(91,227,122,.7); } 70% { box-shadow: 0 0 0 10px rgba(91,227,122,0); } 100% { box-shadow: 0 0 0 0 rgba(91,227,122,0); } }

  /* Section titles */
  .eyebrow { display: inline-flex; align-items: center; gap: 10px; }
  .eyebrow::before { content: ""; width: 28px; height: 2px; background: var(--gold-grad); border-radius: 2px; }
  .section-title { position: relative; display: inline-block; }
  section { position: relative; }
  section.alt { background: linear-gradient(180deg, #fbf1dc 0%, #fff7e6 100%); }
  .lead { font-size: 1.12rem; }

  /* Reveal */
  .reveal { opacity: 0; transform: translateY(26px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1); }
  .reveal.in { opacity: 1; transform: none; }

  /* About pillars */
  .pillar {
    border-left: none; position: relative; overflow: hidden;
    background: linear-gradient(#fff, #fffdf8); box-shadow: 0 8px 24px rgba(125,15,19,.08);
    transition: transform .3s ease, box-shadow .3s ease;
  }
  .pillar::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--gold-grad); }
  .pillar:hover { transform: translateX(6px); box-shadow: 0 14px 34px rgba(125,15,19,.14); }

  /* Cuisine cards */
  .cuisine {
    background: linear-gradient(160deg, #fff, #fff6e0); border: 1px solid transparent;
    box-shadow: 0 10px 30px rgba(125,15,19,.08); transition: transform .35s ease, box-shadow .35s ease;
  }
  .cuisine:hover { transform: translateY(-8px); box-shadow: 0 22px 44px rgba(125,15,19,.18); }
  .cuisine .glyph {
    width: 64px; height: 64px; line-height: 64px; margin: 0 auto 6px; border-radius: 50%;
    background: var(--gold-grad); color: var(--red-dark); font-size: 1.5rem; font-weight: 800;
    box-shadow: 0 6px 16px rgba(230,179,37,.4);
  }

  /* Menu */
  .menu-tabs button { transition: all .25s ease; }
  .menu-tabs button:hover { transform: translateY(-2px); }
  .menu-tabs button.active { background: var(--gold-grad); border-color: transparent; color: var(--ink); box-shadow: 0 8px 18px rgba(230,179,37,.4); }
  .menu-card {
    position: relative; overflow: hidden; border: 1px solid #f0e2c8;
    box-shadow: 0 8px 22px rgba(60,30,10,.07);
    transition: transform .3s ease, box-shadow .3s ease;
    animation: rise .6s cubic-bezier(.2,.7,.2,1) both;
  }
  .menu-card::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--gold-grad); }
  .menu-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(60,30,10,.14); }
  .menu-card h3 { border-bottom: 1px solid #efd9a0; font-size: 1.25rem; }
  .menu-card .note { font-family: Georgia, serif; }
  .item { transition: background .2s ease; border-radius: 6px; padding: 8px 6px; }
  .item:hover { background: #fff8e8; }
  .item .price { color: var(--red-dark); }
  @keyframes rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }

  /* Info cards */
  .card { position: relative; overflow: hidden; box-shadow: 0 14px 36px rgba(60,30,10,.08); border: 1px solid #f0e2c8; }
  .card::after { content: ""; position: absolute; right: -60px; top: -60px; width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, rgba(230,179,37,.22), transparent 70%); pointer-events: none; }
  .card h3 { font-size: 1.45rem; }
  .svc { background: linear-gradient(135deg, #fff3cc, #fce7a6); border: 1px solid #efd9a0; }

  /* Order band */
  .order-band {
    position: relative; overflow: hidden;
    background:
      radial-gradient(700px 300px at 15% 0%, rgba(255,215,120,.3), transparent 70%),
      linear-gradient(135deg, #c51d22, #7d0f13);
  }
  .order-band h2 { font-size: clamp(2rem, 5vw, 3rem); }
  .order-band .btn { font-size: 1.05rem; padding: 14px 34px; }

  /* Footer */
  footer { position: relative; background: linear-gradient(180deg, #2a1b12, #1a100a); border-top: 3px solid transparent; border-image: var(--gold-grad) 1; }

  /* Modals */
  .overlay { backdrop-filter: blur(4px); animation: fade .25s ease; }
  .panel { animation: rise .35s cubic-bezier(.2,.7,.2,1) both; border: 1px solid #f0e2c8; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .radio-row label { transition: all .2s ease; }
  .radio-row label:hover { border-color: var(--gold); }
  .form-row input:focus, .form-row select:focus, .form-row textarea:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(230,179,37,.25); }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .reveal { opacity: 1; transform: none; }
  }

  /* ---- Added: mobile action bar, map, gallery, FAQ, catering ---- */
  .mobile-bar { display: none; }
  .map-wrap { margin-top: 26px; border-radius: 14px; overflow: hidden; box-shadow: 0 14px 36px rgba(60,30,10,.12); }
  .map-wrap iframe { display: block; width: 100%; height: 340px; border: 0; }
  .promo { display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px; align-items: center; background: linear-gradient(135deg, var(--red), var(--red-dark)); color: #fff; border-radius: 18px; padding: 36px; box-shadow: 0 18px 44px rgba(125,15,19,.3); }
  .promo h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin-bottom: 8px; }
  .promo p { margin: 0; opacity: .92; }
  .promo .btn { justify-self: end; }
  .gallery { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .gallery .tile { aspect-ratio: 4 / 3; border-radius: 14px; display: flex; align-items: flex-end; padding: 12px; color: #fff; font-family: "Trebuchet MS", Arial, sans-serif; font-size: .9rem; font-weight: 700; background: linear-gradient(135deg, #d24a2c, #7d0f13); box-shadow: 0 10px 24px rgba(60,30,10,.15); }
  .gallery .tile:nth-child(2) { background: linear-gradient(135deg, #e6b325, #b3171c); }
  .gallery .tile:nth-child(3) { background: linear-gradient(135deg, #8c2a1c, #e6b325); }
  .gallery .tile:nth-child(4) { background: linear-gradient(135deg, #b3171c, #3a0a0c); }
  .gallery-note { font-size: .88rem; color: var(--muted); margin-top: 12px; }
  .faq { display: grid; gap: 12px; max-width: 820px; }
  .faq details { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px 20px; }
  .faq summary { cursor: pointer; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; color: var(--red-dark); list-style: none; }
  .faq summary::after { content: "+"; float: right; color: var(--red); font-size: 1.3rem; line-height: 1; }
  .faq details[open] summary::after { content: "–"; }
  .faq details p { margin: 10px 0 0; color: var(--muted); }
  @media (max-width: 900px) {
    .promo { grid-template-columns: 1fr; }
    .promo .btn { justify-self: start; }
    .gallery { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 640px) {
    body { padding-bottom: 72px; }
    .mobile-bar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 60; display: grid; grid-template-columns: 1fr 1fr; background: var(--red-dark); box-shadow: 0 -6px 20px rgba(0,0,0,.25); }
    .mobile-bar a { color: #fff; text-decoration: none; text-align: center; padding: 18px 10px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; letter-spacing: .5px; }
    .mobile-bar a + a { background: var(--gold); color: var(--ink); }
    .promo { padding: 26px; }
  }

  /* ===== Premium pass: lanterns, gold foil, fret dividers, 3D tilt ===== */
  .hero { position: relative; overflow: hidden; isolation: isolate; }
  .hero::after {
    content: ""; position: absolute; left: 50%; top: 40%; width: 900px; height: 900px; transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(255,214,120,.28), transparent 60%); z-index: -1; pointer-events: none;
    animation: pulse-glow 6s ease-in-out infinite;
  }
  @keyframes pulse-glow { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
  .lantern {
    position: absolute; width: 56px; height: 74px; border-radius: 50% / 42%; z-index: 0; pointer-events: none;
    background: radial-gradient(circle at 36% 30%, #ffe08a 0%, #f04b32 42%, #b3171c 78%, #6e0b0f 100%);
    box-shadow: 0 0 36px rgba(255,200,87,.55), inset -6px -4px 12px rgba(0,0,0,.25);
    transform-origin: 50% -120px; animation: sway 6s ease-in-out infinite;
  }
  .lantern::before { content: ""; position: absolute; top: -18px; left: 50%; width: 2px; height: 18px; margin-left: -1px; background: #e6b325; }
  .lantern::after { content: ""; position: absolute; bottom: -22px; left: 50%; width: 2px; height: 22px; margin-left: -1px; background: linear-gradient(#e6b325, transparent); }
  .lantern.l1 { left: 5%; top: 14%; }
  .lantern.l2 { right: 7%; top: 10%; width: 42px; height: 58px; animation-delay: -2s; }
  .lantern.l3 { right: 18%; bottom: 16%; width: 34px; height: 46px; animation-delay: -4s; opacity: .85; }
  @keyframes sway { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
  .hero .seal { animation: spin 40s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Gold foil headings */
  .hero h1, .section-title {
    background: linear-gradient(100deg, #7d0f13 0%, #b3171c 30%, #e6b325 50%, #b3171c 70%, #7d0f13 100%);
    background-size: 220% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
    animation: foil 9s linear infinite;
  }
  .hero h1 { color: transparent; background-image: linear-gradient(100deg, #fff 0%, #ffe9a8 35%, #e6b325 50%, #fff 70%); background-size: 220% auto; }
  .section-title { display: inline-block; padding-bottom: 6px; }
  .section-title::after {
    content: ""; display: block; width: 72px; height: 3px; margin-top: 8px; border-radius: 3px;
    background: linear-gradient(90deg, #e6b325, #b3171c); transform-origin: left; animation: grow 1.2s ease both;
  }
  @keyframes foil { to { background-position: 220% center; } }
  @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

  /* Fret-pattern dividers at the top of each section */
  section { position: relative; }
  section::before {
    content: ""; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: min(620px, 88%); height: 14px; opacity: .55; pointer-events: none;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='14' viewBox='0 0 40 14'%3E%3Cpath d='M2 12V2h10v8H6V6h4' fill='none' stroke='%23c8921a' stroke-width='1.4'/%3E%3C/svg%3E") repeat-x center / 40px 14px;
  }

  /* Buttons with a shine sweep */
  .btn { position: relative; overflow: hidden; }
  .btn::after {
    content: ""; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
    background: linear-gradient(105deg, transparent, rgba(255,255,255,.45), transparent);
    transform: skewX(-20deg); transition: left .6s ease;
  }
  .btn:hover::after { left: 130%; }

  /* Premium cards: glass + gold edge + 3D tilt */
  .menu-card, .cuisine, .pillar, .faq details, .card {
    transition: transform .25s ease, box-shadow .3s ease, border-color .3s ease;
    transform-style: preserve-3d; will-change: transform;
  }
  .menu-card { animation-fill-mode: backwards; border: 1px solid rgba(230,179,37,.25); }
  .menu-card::before { background: linear-gradient(90deg, #7d0f13, #e6b325, #b3171c); }
  .menu-card:hover, .cuisine:hover, .pillar:hover { border-color: rgba(230,179,37,.6); box-shadow: 0 26px 50px rgba(125,15,19,.22), 0 0 0 1px rgba(230,179,37,.15); }
  .cuisine { background: linear-gradient(160deg, rgba(255,255,255,.95), rgba(255,246,226,.9)); border: 1px solid rgba(230,179,37,.25); }
  .cuisine .glyph { transform: translateZ(28px); box-shadow: 0 10px 24px rgba(179,23,28,.35); }
  .card { background: linear-gradient(160deg, #fff, #fff8ec); }
  .item { transition: background .2s ease, padding-left .2s ease; }
  .item:hover { padding-left: 12px; background: linear-gradient(90deg, rgba(230,179,37,.12), transparent); }
  .order-band { background: radial-gradient(900px 400px at 20% 0%, rgba(255,214,120,.35), transparent 60%), linear-gradient(135deg, #c51d22, #7d0f13); }

  /* Header: gold hairline */
  header.site { border-bottom: 1px solid rgba(230,179,37,.55); }
  header.site .brand span { text-shadow: 0 0 14px rgba(255,200,87,.5); }

  @media (prefers-reduced-motion: reduce) {
    .lantern, .hero::after, .hero h1, .section-title, .section-title::after { animation: none !important; }
  }
  @media (max-width: 640px) { .lantern.l3 { display: none; } .lantern { width: 42px; height: 56px; } }

  /* ===== Hero polish: gilt inset frame, seal halo, sheen ===== */
  .hero { border-bottom: 1px solid rgba(230,179,37,.5); box-shadow: inset 0 0 0 10px rgba(125,15,19,.25), inset 0 0 0 11px rgba(230,179,37,.35); }
  .hero .seal::after { content: ""; position: absolute; inset: -12px; border-radius: 50%; border: 1px dashed rgba(249,222,122,.55); }
  .hero .seal { position: relative; }
  .open-pill { border-color: rgba(230,179,37,.6); box-shadow: 0 0 22px rgba(230,179,37,.18); }
  .hero .actions .btn { box-shadow: 0 10px 28px rgba(230,179,37,.45), inset 0 1px 0 rgba(255,255,255,.5); }
  .hero .actions .btn.ghost { box-shadow: inset 0 0 0 1px rgba(249,222,122,.5); }
  .hero h1::after { content: ""; display: block; width: 150px; height: 2px; margin: 14px auto 0; background: linear-gradient(90deg, transparent, #f9de7a, transparent); box-shadow: 0 0 14px rgba(249,222,122,.7); }
  .hero .kicker, .hero .open-pill, .hero p, .hero .actions { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }
  .hero .kicker { animation-delay: .1s; }
  .hero .open-pill { animation-delay: .25s; }
  .hero p { animation-delay: .4s; }
  .hero .actions { animation-delay: .55s; }
  @media (max-width: 640px) { .hero { box-shadow: inset 0 0 0 6px rgba(125,15,19,.25), inset 0 0 0 7px rgba(230,179,37,.35); } }

  /* ===== Fancy pass: gilt frames, foil accents ===== */
  .menu-card, .card, .cuisine, .menu-card:hover, .cuisine:hover {
    box-shadow: inset 0 0 0 4px #fffaf2, inset 0 0 0 5px rgba(230,179,37,.4), 0 14px 36px rgba(60,30,10,.1);
  }
  .menu-card:hover, .cuisine:hover { box-shadow: inset 0 0 0 4px #fffaf2, inset 0 0 0 5px rgba(230,179,37,.6), 0 26px 50px rgba(125,15,19,.2); }
  .menu-card h3 {
    background: linear-gradient(90deg, #7d0f13, #b3171c 45%, #e6b325 55%, #7d0f13);
    background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
    animation: foil 9s linear infinite;
  }
  .promo {
    border: 1px solid rgba(230,179,37,.5);
    box-shadow: inset 0 0 0 6px rgba(125,15,19,.35), inset 0 0 0 7px rgba(230,179,37,.5), 0 18px 44px rgba(125,15,19,.3);
  }
  .order-band { border-top: 1px solid rgba(230,179,37,.5); border-bottom: 1px solid rgba(230,179,37,.5); }
  .order-band h2 {
    background: linear-gradient(100deg, #fff 0%, #ffe9a8 40%, #e6b325 50%, #fff 75%);
    background-size: 220% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
    animation: foil 9s linear infinite;
  }
  .faq details[open] { border-color: rgba(230,179,37,.6); box-shadow: 0 10px 26px rgba(125,15,19,.1); }
  .hero .kicker { color: #f9de7a; }
  @media (prefers-reduced-motion: reduce) { .menu-card h3, .order-band h2 { animation: none !important; } }


/* ===== Hover: cards grow and tilt in 3D ===== */
  .cuisine, .menu-card, .pillar, .zodiac-item, .card, .rev-card, .acc-card, .map-link, .gallery .tile, .faq details {
    transition: transform .4s cubic-bezier(.2,.7,.2,1), box-shadow .4s ease, border-color .3s ease;
    transform-origin: center center;
  }
  .cuisine:hover, .menu-card:hover, .pillar:hover, .zodiac-item:hover, .card:hover, .rev-card:hover, .acc-card:hover, .map-link:hover, .gallery .tile:hover {
    transform: perspective(900px) translateY(-6px) scale(1.07) rotateX(5deg);
  }
  .pillar:hover { transform: perspective(900px) translateX(6px) scale(1.04) rotateY(-4deg); }
  .btn:hover { transform: translateY(-2px) scale(1.06); }
  @media (hover: none) {
    .cuisine:hover, .menu-card:hover, .pillar:hover, .zodiac-item:hover, .card:hover, .rev-card:hover, .acc-card:hover, .map-link:hover, .gallery .tile:hover, .btn:hover { transform: none; }
  }

/* ===== Zodiac: years pop up on hover ===== */
  .zodiac-item::after {
    content: "Years: " attr(data-years) "\A" attr(data-desc); white-space: pre-line; position: absolute; left: 50%; top: 100%; z-index: 5;
    transform: translate(-50%, 4px); width: max-content; max-width: 220px; padding: 8px 12px; border-radius: 10px;
    background: var(--red-dark); color: #fff7e6; font-family: "Trebuchet MS", Arial, sans-serif; font-size: .8rem; line-height: 1.4;
    box-shadow: 0 10px 24px rgba(60,10,10,.3); opacity: 0; pointer-events: none; transition: opacity .25s ease, transform .25s ease;
  }
  .zodiac-item:hover::after, .zodiac-item:focus-visible::after { opacity: 1; transform: translate(-50%, 10px); }
  .zodiac-item { cursor: default; }
  .zodiac-item:hover, .zodiac-item:focus-visible { z-index: 20; }

/* ===== Headings: bold and red ===== */
  h2, h3 { color: #b3171c !important; -webkit-text-fill-color: #b3171c !important; font-weight: 900 !important; background: none !important; animation: none !important; text-shadow: none; }
  .rev-cn .section-title, .rev-cn h2, .rev-cn h3, .acc-new h3 { color: #f9de7a !important; -webkit-text-fill-color: #f9de7a !important; }
  .order-band h2, .promo h2 { color: #fff !important; -webkit-text-fill-color: #fff !important; }
  .hero h1 { color: #fff !important; -webkit-text-fill-color: #fff !important; font-weight: 900 !important; }

/* ===== AI chat widget ===== */
  .chat-fab { position: fixed; right: 20px; bottom: 20px; z-index: 70; border: 0; border-radius: 999px; padding: 14px 22px; background: linear-gradient(135deg, #b3171c, #7d0f13); color: #fff7e6; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; font-size: .95rem; letter-spacing: .5px; cursor: pointer; box-shadow: 0 12px 28px rgba(60,10,10,.35), inset 0 0 0 2px rgba(230,179,37,.6); }
  .chat-fab:hover { transform: translateY(-2px) scale(1.04); }
  .chat-panel { position: fixed; right: 20px; bottom: 84px; z-index: 70; width: min(370px, 92vw); height: 480px; display: flex; flex-direction: column; background: #fffaf2; border: 2px solid #e6b325; border-radius: 18px; box-shadow: 0 20px 50px rgba(60,10,10,.35); overflow: hidden; }
  .chat-panel[hidden] { display: none; }
  .chat-head { background: linear-gradient(135deg, #b3171c, #7d0f13); color: #f9de7a; padding: 14px 16px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; display: flex; justify-content: space-between; align-items: center; }
  .chat-head button { background: none; border: 0; color: #fff7e6; font-size: 1.4rem; cursor: pointer; line-height: 1; }
  .chat-log { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
  .chat-msg { max-width: 85%; padding: 10px 14px; border-radius: 14px; font-size: .95rem; line-height: 1.45; white-space: pre-wrap; }
  .chat-msg.bot { align-self: flex-start; background: #fff; border: 1px solid #ecdcc4; color: #2a1b12; }
  .chat-msg.user { align-self: flex-end; background: #b3171c; color: #fff7e6; }
  .chat-form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #ecdcc4; background: #fff; }
  .chat-form input { flex: 1; padding: 10px 12px; border: 1px solid #ecdcc4; border-radius: 999px; font: inherit; }
  .chat-form input:focus { outline: none; border-color: #e6b325; box-shadow: 0 0 0 3px rgba(230,179,37,.25); }
  .chat-form button { border: 0; border-radius: 999px; padding: 10px 18px; background: linear-gradient(135deg, #f9de7a, #e6b325); color: #2a1b12; font-weight: 800; cursor: pointer; font-family: "Trebuchet MS", Arial, sans-serif; }

/* ===== Lunar New Year countdown + fortune cookie ===== */
  .lny { background: radial-gradient(700px 300px at 20% 0%, rgba(249,222,122,.25), transparent 60%), linear-gradient(135deg, #b3171c, #5e0c10); color: #fff7e6; padding: 44px 0; text-align: center; border-top: 1px solid rgba(230,179,37,.5); border-bottom: 1px solid rgba(230,179,37,.5); }
  .lny-wrap { display: flex; gap: 36px; align-items: center; justify-content: center; flex-wrap: wrap; }
  .lny-cn { font-family: "Noto Sans SC", "PingFang SC", sans-serif; font-size: 1.8rem; color: #f9de7a; letter-spacing: 8px; }
  .lny-text { font-family: "Playfair Display", Georgia, serif; font-size: 1.5rem; font-weight: 800; margin-top: 6px; }
  #lny-days { color: #f9de7a; font-size: 2.8rem; font-weight: 900; margin-right: 4px; }
  .lny-sub { opacity: .85; font-family: "Trebuchet MS", Arial, sans-serif; letter-spacing: 1px; font-size: .95rem; margin-top: 4px; }
  .cookie { background: linear-gradient(135deg, #f9de7a, #e6b325); color: #2a1b12; border: 0; border-radius: 999px; padding: 14px 26px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; font-size: 1rem; cursor: pointer; box-shadow: 0 10px 26px rgba(0,0,0,.25); transition: transform .25s ease; }
  .cookie:hover { transform: translateY(-2px) scale(1.05) rotate(-2deg); }
  .fortune-text { margin: 14px auto 0; max-width: 380px; min-height: 1.6em; font-style: italic; font-size: 1.1rem; color: #f9de7a; animation: rise .6s ease both; }
  @media (max-width: 640px) { .lny-wrap { flex-direction: column; gap: 22px; } #lny-days { font-size: 2.2rem; } }

/* ===== Trust row, favorites, how-to-order, readability ===== */
  .lead, .fine, .menu-foot, .about-grid p { color: #4d3a2e; }
  .trust-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; max-width: 1000px; margin: -28px auto 0; position: relative; z-index: 2; padding: 0 20px; }
  .trust-row > div { background: #fff; border: 1px solid rgba(230,179,37,.4); border-radius: 14px; padding: 16px 18px; text-align: center; box-shadow: 0 10px 26px rgba(60,10,10,.12); }
  .trust-row strong { display: block; font-family: "Trebuchet MS", Arial, sans-serif; color: #b3171c; font-size: 1rem; }
  .trust-row span { font-size: .9rem; color: #4d3a2e; }
  .fav-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-top: 28px; }
  .fav-card { display: block; background: #fff; border: 1px solid rgba(230,179,37,.35); border-radius: 16px; padding: 26px 20px; text-decoration: none; color: #2a1b12; text-align: center; box-shadow: 0 12px 30px rgba(125,15,19,.08); transition: transform .3s ease, box-shadow .3s ease; }
  .fav-card:hover { transform: translateY(-6px); box-shadow: 0 22px 44px rgba(125,15,19,.16); }
  .fav-card h3 { font-size: 1.1rem; color: #7d0f13; margin: 12px 0 6px; }
  .fav-card p { margin: 0; color: #4d3a2e; font-size: .92rem; }
  .fav-price { display: block; margin-top: 12px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; color: #b3171c; }
  .fav-badge { display: inline-block; background: #e6b325; color: #2a1b12; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; font-size: .72rem; letter-spacing: 1px; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; }
  .how { background: #fff7e6; text-align: center; }
  .how-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 28px; }
  .how-grid .num { display: inline-flex; width: 52px; height: 52px; border-radius: 50%; align-items: center; justify-content: center; background: linear-gradient(135deg, #f9de7a, #e6b325); color: #7d0f13; font-family: "Playfair Display", Georgia, serif; font-weight: 900; font-size: 1.4rem; margin-bottom: 10px; }
  .how-grid h3 { font-size: 1.1rem; color: #7d0f13; margin-bottom: 6px; }
  .how-grid p { margin: 0; color: #4d3a2e; }
  @media (max-width: 900px) { .fav-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .trust-row, .how-grid, .fav-grid { grid-template-columns: 1fr; } }

/* ===== Countdown and fortune cookie, redesigned ===== */
  .lny { box-shadow: inset 0 0 0 10px rgba(125,15,19,.35), inset 0 0 0 11px rgba(230,179,37,.45); }
  .lny-cn { font-size: 2.2rem; letter-spacing: 10px; }
  .lny-text { font-size: 1.9rem; }
  #lny-days { font-size: 5rem; line-height: 1; background: linear-gradient(180deg, #fff3c4, #e6b325 70%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 6px 18px rgba(0,0,0,.35)); }
  .lny-cookie { text-align: center; }
  .cookie-btn { display: block; margin: 0 auto; background: none; border: 0; padding: 0; cursor: pointer; }
  .cookie-btn svg { filter: drop-shadow(0 16px 24px rgba(0,0,0,.4)); transition: transform .35s ease; }
  .cookie-btn:hover svg { transform: rotate(-4deg) scale(1.05); }
  .cookie-label { display: block; margin-top: 8px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #f9de7a; font-size: .8rem; }
  .half { transform-box: fill-box; transform-origin: center; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
  .lny-cookie.cracked .half.l { transform: translate(-18px, -14px) rotate(-18deg); }
  .lny-cookie.cracked .half.r { transform: translate(18px, -14px) rotate(18deg); }
  .paper { display: none; margin: 14px auto 0; max-width: 340px; background: linear-gradient(#fffdf5, #fff1cf); border: 2px solid #e6b325; border-radius: 10px; padding: 16px 20px; box-shadow: 0 16px 30px rgba(0,0,0,.28); }
  .lny-cookie.cracked .paper { display: block; animation: rise .6s cubic-bezier(.2,.7,.2,1) both; }
  .paper .fortune-text { color: #7d0f13; margin: 0; font-size: 1.1rem; animation: none; }

/* ===== About: centered single column ===== */
  .about-grid { grid-template-columns: 1fr; max-width: 760px; margin: 0 auto; text-align: center; }
  .about-grid .eyebrow { justify-content: center; }
  .about-grid .eyebrow::before { display: none; }
  .about-grid .section-title::after { margin-left: auto; margin-right: auto; }

/* ===== Centered layout + language switcher + Chinese font ===== */
section .wrap { text-align: center; }
section .section-title { margin-left: auto; margin-right: auto; }
section .section-title::after { margin-left: auto; margin-right: auto; }
section .lead { margin-left: auto; margin-right: auto; }
section .eyebrow { justify-content: center; }
.menu-tabs { justify-content: center; }
.menu-grid, .menu-card, .item { text-align: left; }
.menu-card h3, .menu-card .note { text-align: center; }
.menu-foot { text-align: center; }
.faq { margin: 0 auto; text-align: left; }
.faq details, .faq summary { text-align: left; }
.card, .pillar, .cuisine { text-align: center; }
.contact-line { justify-content: center; }
.contact-line span:last-child { text-align: left; }
.svc { margin: 4px 4px; }
.map-wrap { margin-left: auto; margin-right: auto; max-width: 1000px; }
.promo { text-align: center; }
.promo .btn { justify-self: center; }
.order-band { text-align: center; }
footer .wrap { justify-content: center; text-align: center; }
.gallery { margin-left: auto; margin-right: auto; }
.order-band .btn, .gallery-note { margin-left: auto; margin-right: auto; }
.about-grid p { text-align: center; }
.hero-text-fix { text-align: center; }
.hero .actions { justify-content: center; }
.hero .kicker, .hero .open-pill { margin-left: auto; margin-right: auto; }
.hero h1, .hero p { text-align: center; }
table.hours { text-align: center; }
table.hours td:last-child { text-align: right; }
.hero .actions .btn { margin: 0 4px; padding: 15px 34px; font-size: 1.05rem; }
.cn-strip { background: var(--red-dark); color: #f9de7a; text-align: center; padding: 16px 20px; font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 1.05rem; letter-spacing: 6px; border-bottom: 1px solid rgba(230,179,37,.5); box-shadow: inset 0 0 0 4px rgba(230,179,37,.12); }
.cn-strip i { font-style: normal; color: #e6b325; margin: 0 10px; letter-spacing: 0; }
@media (max-width: 640px) { .cn-strip { letter-spacing: 2px; font-size: .95rem; } .cn-strip i { margin: 0 6px; } }
  @media (max-width: 640px) {
    .hero { padding: 88px 20px 96px; }
    .hero .seal { width: 88px; height: 88px; font-size: 2rem; margin-bottom: 16px; }
  }

.rev-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin: 34px auto 0; max-width: 1000px; }
  .rev-card { display: block; text-decoration: none; color: var(--ink); text-align: center; background: linear-gradient(160deg, #fff, #fff6e0); border: 1px solid rgba(230,179,37,.3); border-radius: 16px; padding: 30px 24px; box-shadow: 0 12px 30px rgba(125,15,19,.1); transition: transform .3s ease, box-shadow .3s ease; }
  .rev-card:hover { transform: translateY(-6px); box-shadow: 0 22px 44px rgba(125,15,19,.18); }
  .rev-card .glyph { width: 64px; height: 64px; line-height: 64px; margin: 0 auto 14px; border-radius: 50%; background: linear-gradient(135deg, #f9de7a, #e6b325, #c8921a); color: #7d0f13; font-size: 1.5rem; font-weight: 800; font-family: "Playfair Display", serif; box-shadow: 0 6px 16px rgba(230,179,37,.4); }
  .rev-card h3 { font-size: 1.2rem; color: var(--red-dark); margin-bottom: 8px; }
  .rev-card p { margin: 0; color: var(--muted); font-size: .95rem; }
  .rev-card .go { display: inline-block; margin-top: 16px; color: var(--red); font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; font-size: .9rem; letter-spacing: .5px; }
  @media (max-width: 900px) { .rev-grid { grid-template-columns: 1fr; max-width: 460px; } }

.rev-cn { background: radial-gradient(900px 400px at 50% 0%, rgba(255,214,120,.2), transparent 60%), linear-gradient(180deg, #8f1419 0%, #5e0c10 100%); color: #fff7e6; }
  .rev-cn .eyebrow { color: #f9de7a; }
  .rev-cn .eyebrow::before { background: #f9de7a; }
  .rev-cn .section-title { background: none; color: #f9de7a; animation: none; text-shadow: 0 4px 18px rgba(0,0,0,.3); }
  .rev-cn .section-title::after { background: #e6b325; }
  .rev-cn .lead { color: #f1dcc0; }
  .cn-mark { color: #f9de7a; font-family: "Noto Sans SC", "PingFang SC", sans-serif; margin-left: 12px; letter-spacing: 4px; }
  .cn-line { font-family: "Noto Sans SC", "PingFang SC", sans-serif; color: #e6b325; letter-spacing: 8px; font-size: 1rem; margin: 18px 0 0; }
  .rev-cn .rev-card { background: linear-gradient(160deg, #fffaf0, #fbe9c4); border: 2px solid #e6b325; }
  .rev-cn .rev-card .go { color: #b3171c; }
  .seal { background: #b3171c !important; color: #f9de7a !important; border-radius: 10px !important; font-family: "Noto Sans SC", "PingFang SC", sans-serif !important; font-size: 1.7rem !important; box-shadow: inset 0 0 0 2px #e6b325, 0 6px 16px rgba(120,10,12,.35) !important; }

body { background-color: #f8ecd6; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Cpath d='M4 42V4h36v36H10V12h24v24H16V18h12' fill='none' stroke='%23b3171c' stroke-opacity='.10' stroke-width='1.3'/%3E%3C/svg%3E"), radial-gradient(circle at 15% 10%, rgba(230,179,37,.16), transparent 45%), radial-gradient(circle at 85% 90%, rgba(179,23,28,.08), transparent 50%); background-attachment: fixed; }
  section.alt { background-color: #f5e2bd; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Cpath d='M4 42V4h36v36H10V12h24v24H16V18h12' fill='none' stroke='%23b3171c' stroke-opacity='.13' stroke-width='1.3'/%3E%3C/svg%3E"), linear-gradient(180deg, #f7e6c4 0%, #fbeccf 100%); }

.zodiac-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; margin: 30px auto 0; max-width: 1000px; }
  .zodiac-item { background: linear-gradient(160deg, #fff, #fff6e0); border: 1px solid rgba(230,179,37,.35); border-radius: 14px; padding: 18px 8px 14px; box-shadow: 0 10px 26px rgba(125,15,19,.08); text-align: center; transition: transform .3s ease, box-shadow .3s ease; position: relative; }
  .zodiac-item:hover { transform: translateY(-5px); box-shadow: 0 18px 36px rgba(125,15,19,.16); }
  .zodiac-item .cn { font-family: "Noto Sans SC", "PingFang SC", sans-serif; font-size: 2.2rem; font-weight: 700; color: #b3171c; line-height: 1.15; }
  .zodiac-item .en { font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; color: var(--ink); font-size: .92rem; margin-top: 6px; }
  .zodiac-item .badge { display: inline-block; margin-top: 8px; font-family: "Trebuchet MS", Arial, sans-serif; font-size: .72rem; font-weight: 700; letter-spacing: 1px; padding: 3px 10px; border-radius: 999px; background: #f3e3bd; color: var(--red-dark); }
  .zodiac-item.current { background: linear-gradient(160deg, #c51d22, #7d0f13); border-color: #e6b325; }
  .zodiac-item.current .cn { color: #f9de7a; }
  .zodiac-item.current .en { color: #fff7e6; }
  .zodiac-item.current .badge { background: #e6b325; color: var(--ink); }
  .zodiac-item.next { border: 2px solid #e6b325; }
  @media (max-width: 900px) { .zodiac-grid { grid-template-columns: repeat(4, 1fr); } }
  @media (max-width: 640px) { .zodiac-grid { grid-template-columns: repeat(3, 1fr); gap: 10px; } .zodiac-item .cn { font-size: 1.8rem; } }

.tip-card { max-width: 560px; margin: 30px auto 0; text-align: center; }
  .tip-label { display: block; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 700; margin-bottom: 8px; }
  .tip-input { width: 100%; max-width: 260px; padding: 12px; border: 1px solid var(--line); border-radius: 10px; font: inherit; font-size: 1.2rem; text-align: center; }
  .tip-options { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 26px 0 20px; }
  .tip-btn { position: relative; background: #fff; border: 2px solid var(--line); border-radius: 12px; padding: 14px 8px; font-family: "Trebuchet MS", Arial, sans-serif; font-weight: 800; font-size: 1.1rem; color: var(--ink); cursor: pointer; transition: all .2s ease; }
  .tip-btn:hover { border-color: var(--gold); }
  .tip-btn.active { background: linear-gradient(135deg, #f9de7a, #e6b325); border-color: #e6b325; box-shadow: 0 8px 18px rgba(230,179,37,.35); }
  .tip-btn.rec { border-color: #b3171c; }
  .rec-tag { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #b3171c; color: #fff; font-size: .66rem; letter-spacing: 1px; padding: 3px 9px; border-radius: 999px; white-space: nowrap; text-transform: uppercase; }
  .tip-out { display: grid; gap: 8px; border-top: 2px solid var(--gold); padding-top: 14px; }
  .tip-out > div { display: flex; justify-content: space-between; font-family: "Trebuchet MS", Arial, sans-serif; }
  .tip-out strong { color: var(--red-dark); font-size: 1.15rem; }
  @media (max-width: 640px) { .tip-options { grid-template-columns: repeat(2, 1fr); } }

#checkout-modal { align-items: center; }
  #checkout-modal .panel { max-width: 600px; text-align: center; padding: 34px 30px 28px; border-radius: 20px; background: linear-gradient(170deg, #fffdf7 0%, #fdf0d5 100%); border: 2px solid #e6b325; box-shadow: 0 0 0 6px rgba(230,179,37,.15), 0 24px 60px rgba(60,10,10,.35); overflow: hidden; }
  #checkout-modal .panel::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 8px; background: linear-gradient(90deg, #7d0f13, #e6b325, #b3171c, #e6b325, #7d0f13); }
  #checkout-modal .panel h2 { color: #7d0f13; font-size: 1.8rem; margin-bottom: 18px; }
  #checkout-modal .co-seal { width: 60px; height: 60px; line-height: 60px; margin: 6px auto 10px; border-radius: 12px; background: #b3171c; color: #f9de7a; font-family: "Noto Sans SC", "PingFang SC", sans-serif; font-size: 1.6rem; font-weight: 700; box-shadow: inset 0 0 0 2px #e6b325, 0 8px 18px rgba(120,10,12,.35); transform: rotate(-4deg); }
  #checkout-modal .panel .close { color: #7d0f13; }
  #checkout-modal .form-row > label, #checkout-modal .form-row > .label { text-align: center; }
  #checkout-modal .form-row input, #checkout-modal .form-row select, #checkout-modal .form-row textarea { text-align: center; }
  #checkout-modal .radio-row { justify-content: center; }
  #checkout-modal .radio-row label { flex: 1; max-width: 240px; }
  #checkout-modal .totals { max-width: 380px; margin: 14px auto 0; text-align: left; }
  #checkout-modal .totals .grand { border-top-color: #e6b325; }
  #checkout-modal .btn { min-width: 220px; }
  #checkout-modal .fine { text-align: center; }

#checkout-modal select#f-time { color: var(--ink); background-color: #fff; text-align: center; text-align-last: center; font-size: 1rem; cursor: pointer; -webkit-appearance: menulist; appearance: auto; }
  #checkout-modal select#f-time option { color: var(--ink); background: #fff; }

.acc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; max-width: 900px; margin: 30px auto 0; }
  .login-card { max-width: 440px; margin: 30px auto 0; background: linear-gradient(170deg, #fffdf7, #fdf0d5); border: 2px solid #e6b325; border-radius: 18px; padding: 34px 28px; box-shadow: 0 14px 34px rgba(125,15,19,.12); text-align: center; }
  .login-card .login-note { color: var(--muted); margin: 0 0 22px; }
  .login-card .login-btn { min-width: 220px; }
  .login-card .fine { margin-top: 18px; }
  .acc-card { background: linear-gradient(170deg, #fffdf7, #fdf0d5); border: 2px solid #e6b325; border-radius: 18px; padding: 30px 26px; text-align: center; box-shadow: 0 14px 34px rgba(125,15,19,.12); }
  .acc-card h3 { font-size: 1.4rem; color: #7d0f13; margin-bottom: 8px; }
  .acc-card p { color: var(--muted); margin: 0 0 18px; }
  .acc-list { list-style: none; padding: 0; margin: 0 0 22px; text-align: center; color: var(--ink); }
  .acc-list li { padding: 8px 0; border-bottom: 1px dotted var(--line); }
  .acc-list li::before { content: "\2726"; color: #b3171c; margin-right: 8px; }
  .acc-new { background: linear-gradient(170deg, #8f1419, #5e0c10); color: #fff7e6; }
  .acc-new h3 { color: #f9de7a; }
  .acc-new .acc-list { color: #fff7e6; }
  .acc-new .acc-list li { border-color: rgba(230,179,37,.4); }
  .acc-new .acc-list li::before { color: #f9de7a; }
  @media (max-width: 700px) { .acc-grid { grid-template-columns: 1fr; } }

@media (max-width: 1180px) {
    header.site .wrap { gap: 12px; }
    nav a { margin-left: 12px; font-size: .82rem; letter-spacing: .5px; }
    .cart-btn { padding: 7px 12px; }
    header.site .btn { padding: 10px 18px; }
  }
  .map-link { display: flex; align-items: center; justify-content: center; gap: 16px; background: #fff; border: 1px solid rgba(230,179,37,.35); border-radius: 14px; padding: 26px; text-decoration: none; color: var(--ink); font-family: "Trebuchet MS", Arial, sans-serif; box-shadow: 0 10px 26px rgba(60,30,10,.08); transition: transform .25s ease, box-shadow .25s ease; }
  .map-link:hover { transform: translateY(-3px); box-shadow: 0 18px 36px rgba(60,30,10,.14); }
  .map-link strong { display: block; color: var(--red-dark); font-size: 1.1rem; }
  .map-link .map-pin { font-size: 2rem; }

.lang { display: inline-flex; gap: 4px; background: rgba(255,255,255,.14); border-radius: 999px; padding: 3px; }
.lang button {
  border: 0; background: transparent; color: #fff; cursor: pointer; font-weight: 700; font-size: .8rem;
  padding: 6px 12px; border-radius: 999px; font-family: "Trebuchet MS", Arial, sans-serif;
}
.lang button.active { background: #fff; color: var(--red-dark); }
.lang button:hover:not(.active) { background: rgba(255,255,255,.22); }
header.site .wrap { flex-wrap: wrap; }
html[lang="zh"] body, html[lang="zh"] h1, html[lang="zh"] h2, html[lang="zh"] h3, html[lang="zh"] button, html[lang="zh"] .btn {
  font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif !important; letter-spacing: 0;
}
@media (max-width: 640px) {
  header.site .wrap { justify-content: center; }
  .lang { order: 5; }
}
/* ===== Hero polish: cleaner spacing, countdown card ===== */
  .hero { padding: 90px 20px 100px; }
  .hero .lantern.l3 { display: none; }
  .hero .lantern { opacity: .75; }
  .hero h1 { font-size: clamp(3.2rem, 8vw, 5.8rem); }
  .hero p { font-size: 1.2rem; max-width: 600px; }
  .hero .actions .btn { min-width: 220px; }
  .hero .lny-wrap {
    margin: 46px auto 0 !important; max-width: 780px; padding: 28px 34px; gap: 40px;
    background: rgba(255,255,255,.08); border: 1px solid rgba(249,222,122,.45); border-radius: 24px;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 22px 46px rgba(0,0,0,.28);
  }
  .hero .lny-cn { font-size: 1.5rem; letter-spacing: 8px; }
  .hero .lny-text { font-size: 1.4rem; font-weight: 700; }
  .hero #lny-days { font-size: 4.2rem; }
  .hero .lny-sub { opacity: .8; font-size: .9rem; }
  .hero .cookie-btn svg { width: 160px; height: auto; }
  .hero .cookie-label { font-size: .75rem; }
  .hero .paper { max-width: 360px; }
  @media (max-width: 640px) { .hero .lny-wrap { padding: 22px 18px; } }
/* ===== Hero background action: drifting sparkles and moving light ===== */
  .hero .spark {
    position: absolute; width: 8px; height: 8px; border-radius: 50%; z-index: 0; pointer-events: none;
    background: radial-gradient(circle, #fff3c4 0%, #e6b325 55%, transparent 72%);
    box-shadow: 0 0 12px rgba(249,222,122,.9);
    opacity: 0; animation: twinkle 4s ease-in-out infinite, drift 14s ease-in-out infinite;
  }
  .hero .spark.s1 { left: 12%; top: 30%; animation-delay: 0s, -3s; }
  .hero .spark.s2 { left: 86%; top: 22%; width: 6px; height: 6px; animation-delay: -1s, -6s; }
  .hero .spark.s3 { left: 24%; top: 74%; width: 6px; height: 6px; animation-delay: -2s, -9s; }
  .hero .spark.s4 { left: 72%; top: 80%; animation-delay: -3s, -2s; }
  .hero .spark.s5 { left: 50%; top: 14%; width: 5px; height: 5px; animation-delay: -1.5s, -5s; }
  .hero .spark.s6 { left: 94%; top: 62%; width: 7px; height: 7px; animation-delay: -2.5s, -8s; }
  @keyframes twinkle { 0%, 100% { opacity: 0; } 50% { opacity: .95; } }
  @keyframes drift { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(18px, -28px); } }
  .hero::before { animation: float 12s ease-in-out infinite, glowMove 9s ease-in-out infinite alternate; }
  @keyframes glowMove { from { left: -120px; } to { left: 60px; } }
  @media (prefers-reduced-motion: reduce) {
    .hero .spark { animation: none; opacity: .5; }
    .hero::before { animation: none; }
  }
/* ===== 3D: rotating gold coin ring behind the hero ===== */
  .hero { perspective: 1200px; }
  .hero .kicker, .hero h1, .hero p, .hero .actions, .hero .open-pill, .hero .seal, .hero .lny-wrap { position: relative; z-index: 1; }
  .orbit3d {
    position: absolute; left: 50%; top: 42%; width: 0; height: 0; z-index: 0; pointer-events: none;
    transform-style: preserve-3d; animation: spin3d 22s linear infinite;
  }
  .coin {
    position: absolute; left: -34px; top: -34px; width: 68px; height: 68px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: "Noto Sans SC", "PingFang SC", serif; font-size: 1.6rem; font-weight: 700; color: #7d0f13;
    background: radial-gradient(circle at 30% 30%, #fff3c4, #e6b325 55%, #b8860b);
    box-shadow: inset 0 0 0 3px rgba(125,15,19,.35), 0 0 22px rgba(249,222,122,.6);
    transform: rotateY(var(--a)) translateZ(260px); opacity: .6;
  }
  @keyframes spin3d { from { transform: rotateX(-12deg) rotateY(0deg); } to { transform: rotateX(-12deg) rotateY(360deg); } }
  @media (max-width: 640px) { .coin { transform: rotateY(var(--a)) translateZ(150px); width: 52px; height: 52px; left: -26px; top: -26px; font-size: 1.2rem; } }
  @media (prefers-reduced-motion: reduce) { .orbit3d { animation: none; } }
/* ===== Hero title: gold accent on Wok ===== */
  .hero h1 .wok {
    color: #f9de7a !important; -webkit-text-fill-color: #f9de7a !important;
    background: none !important; -webkit-background-clip: border-box; background-clip: border-box;
    text-shadow: 0 6px 30px rgba(249,222,122,.45), 0 0 2px rgba(125,15,19,.4);
  }
/* ===== Hero: more lanterns, richer 3D coins ===== */
  .lantern.l4 { left: 30%; top: 8%; width: 38px; height: 50px; animation-delay: -1s; opacity: .85; }
  .lantern.l5 { right: 30%; bottom: 9%; width: 30px; height: 42px; animation-delay: -3.5s; opacity: .8; }
  .coin {
    width: 76px; height: 76px; left: -38px; top: -38px; font-size: 1.8rem; opacity: .75;
    box-shadow: inset 0 0 0 3px rgba(125,15,19,.35), inset -6px -8px 14px rgba(120,60,0,.35), 0 0 28px rgba(249,222,122,.7);
  }
  .orbit3d { animation-duration: 26s; }
  @media (max-width: 640px) { .lantern.l4, .lantern.l5 { display: none; } .coin { width: 56px; height: 56px; left: -28px; top: -28px; } }
/* ===== Hero: cursor interaction ===== */
  .hero .lantern, .hero .spark, .orbit3d { transition: translate .35s ease-out; }
  .hero:hover .orbit3d { animation-duration: 12s; }
/* ===== Hero coins: constant bobbing and spinning ===== */
  .coin { animation: coinBob 3.2s ease-in-out infinite, coinSpin 7s linear infinite; }
  .coin:nth-child(2n) { animation-duration: 4.1s, 9s; animation-delay: -1s, -2s; }
  .coin:nth-child(3n) { animation-duration: 2.6s, 6s; animation-delay: -0.5s, -3s; }
  @keyframes coinBob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -18px; } }
  @keyframes coinSpin { to { rotate: 360deg; } }
  @media (prefers-reduced-motion: reduce) { .coin { animation: none; } }
/* ===== Fortune cookie: glow, wobble, nicer fortune card ===== */
  .hero .cookie-btn { position: relative; isolation: isolate; }
  .hero .cookie-btn::before {
    content: ""; position: absolute; left: 50%; top: 50%; width: 260px; height: 260px; margin: -130px 0 0 -130px;
    border-radius: 50%; z-index: -1; pointer-events: none;
    background: radial-gradient(circle, rgba(249,222,122,.5), transparent 65%);
    animation: cookieGlow 2.8s ease-in-out infinite;
  }
  .hero .lny-cookie { perspective: 900px; }
  .hero .cookie-btn svg { animation: cookieWobble 3.5s ease-in-out infinite, cookie3d 7s ease-in-out infinite; transform-style: preserve-3d; }
  @keyframes cookie3d {
    0%, 100% { transform: perspective(700px) rotateX(16deg) rotateY(-22deg); }
    50% { transform: perspective(700px) rotateX(-12deg) rotateY(22deg); }
  }
  @keyframes cookieGlow { 0%, 100% { opacity: .55; transform: scale(.9); } 50% { opacity: 1; transform: scale(1.1); } }
  @keyframes cookieWobble { 0%, 100% { rotate: -4deg; } 50% { rotate: 4deg; } }
  .hero .cookie-label {
    display: inline-block; margin-top: 10px; padding: 7px 16px; border-radius: 999px;
    background: rgba(0,0,0,.28); border: 1px solid rgba(249,222,122,.5); color: #f9de7a;
  }
  .hero .paper {
    border: 2px solid #e6b325; outline: 1px dashed rgba(230,179,37,.7); outline-offset: 5px; border-radius: 14px;
    padding: 20px 26px; max-width: 380px;
    box-shadow: 0 18px 36px rgba(0,0,0,.3), inset 0 0 0 4px rgba(255,241,207,.6);
  }
  .hero .fortune-text { font-family: "Playfair Display", Georgia, serif; font-style: italic; font-size: 1.22rem; line-height: 1.5; color: #7d0f13; }
  @media (prefers-reduced-motion: reduce) { .hero .cookie-btn::before, .hero .cookie-btn svg { animation: none; } }
/* ===== Hero: bolder ===== */
  .hero {
    background:
      radial-gradient(900px 520px at 50% -12%, rgba(255,205,90,.42), transparent 62%),
      radial-gradient(700px 420px at 100% 110%, rgba(255,190,60,.3), transparent 60%),
      linear-gradient(170deg, #e0242a 0%, #9a1216 52%, #3d0709 100%);
  }
  .hero .kicker { font-size: 1rem; letter-spacing: 6px; font-weight: 700; color: #ffe38a; }
  .hero h1 { font-size: clamp(3.8rem, 10vw, 7.4rem); font-weight: 900; letter-spacing: -.02em; text-shadow: 0 10px 40px rgba(0,0,0,.35); }
  .hero p { font-size: 1.32rem; font-weight: 600; opacity: 1; }
  .open-pill { padding: 10px 22px; font-size: 1rem; background: rgba(0,0,0,.28); border-color: rgba(249,222,122,.7); }
  .hero .actions .btn { padding: 18px 42px; font-size: 1.15rem; font-weight: 800; }
  .hero .actions .btn.ghost { border-width: 2px; }
/* ===== Hours: centered single card ===== */
  #visit .info-grid { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; }
  #visit .card { text-align: center; }
  #visit .card h3 { text-align: center; }
/* ===== Side edges: moving lanterns and gold motes ===== */
  .edge { position: fixed; top: 0; bottom: 0; width: max(84px, calc((100vw - 1100px) / 2)); pointer-events: none; z-index: 0; overflow: hidden; }
  .edge-l { left: 0; }
  .edge-r { right: 0; }
  .edge .lantern.edge-lantern { position: absolute; opacity: .9; }
  .edge .mote {
    position: absolute; top: -40px; width: 24px !important; height: 34px !important; border-radius: 4px;
    background: linear-gradient(160deg, #d62a2f, #9a1216 70%);
    box-shadow: inset 0 0 0 2px #e6b325, inset 0 0 0 4px rgba(249,222,122,.35), 0 4px 12px rgba(60,0,0,.35); opacity: .9;
    animation: leafFall 13s linear infinite;
  }
  @keyframes leafFall {
    0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
    10% { opacity: .9; }
    25% { transform: translate3d(48px, 25vh, 0) rotate(120deg); }
    50% { transform: translate3d(-44px, 50vh, 0) rotate(240deg); }
    75% { transform: translate3d(46px, 75vh, 0) rotate(360deg); }
    90% { opacity: .9; }
    100% { transform: translate3d(-30px, 112vh, 0) rotate(480deg); opacity: 0; }
  }
  .edge::before {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background-image:
      radial-gradient(circle, rgba(255,243,196,.95) 0 2px, transparent 3px),
      radial-gradient(circle, rgba(230,179,37,.85) 0 1.5px, transparent 2.5px),
      radial-gradient(circle, rgba(249,222,122,.8) 0 2.5px, transparent 3.5px);
    background-size: 97px 151px, 131px 173px, 173px 219px;
    background-position: 0 0, 40px 60px, 90px 20px;
    animation: sparkDrift 22s linear infinite;
    opacity: .9;
  }
  @keyframes sparkDrift { from { background-position: 0 0, 40px 60px, 90px 20px; } to { background-position: 0 -1510px, 40px -1560px, 90px -1420px; } }
  @media (max-width: 900px) { .edge { display: none; } }
  @media (prefers-reduced-motion: reduce) { .edge .mote { animation: none; } .edge .lantern.edge-lantern { animation: none; } }
/* ===== Header: keep Order Online on the same row ===== */
  header.site .wrap { flex-wrap: nowrap; max-width: 1240px; gap: 12px; }
  header.site nav a { margin-left: 12px; font-size: .8rem; letter-spacing: .5px; }
  header.site .lang button { padding: 5px 10px; }
  header.site .cart-btn { padding: 7px 12px; }
  header.site .btn { padding: 10px 18px; white-space: nowrap; }
  @media (max-width: 1100px) { header.site nav { display: none; } }
  @media (max-width: 640px) { header.site .wrap { flex-wrap: wrap; } header.site nav { display: flex; } }
  @media (min-width: 1101px) { header.site .wrap { flex-wrap: nowrap !important; max-width: 1400px; justify-content: center; gap: 26px; } header.site .btn { flex-shrink: 0; } }
/* ===== Consistent layout across phone, tablet, laptop and TV ===== */
  html, body { overflow-x: hidden; max-width: 100%; }
  .hero h1 { font-size: clamp(3.2rem, 9vw, 7.4rem); }
  .hero .actions .btn { min-width: 220px; }
  @media (max-width: 640px) {
    .hero h1 { font-size: clamp(3rem, 15vw, 4.2rem); }
    .hero .actions { flex-direction: column; align-items: center; gap: 12px; }
    .hero .actions .btn { min-width: 0; width: 80%; max-width: 300px; padding: 14px 20px; }
    .chat-fab { bottom: 84px; right: 12px; padding: 12px 16px; font-size: .85rem; }
    .chat-panel { bottom: 150px; right: 10px; }
    .trust-row { margin-top: 0; }
  }
  @media (min-width: 1600px) { .wrap { max-width: 1240px; } }
</style>
</head>
<body>
<div class="edge edge-l" aria-hidden="true">
  <span class="mote" style="left:8px;animation-delay:-1s"></span>
  <span class="mote" style="left:30px;animation-delay:-4s;width:5px;height:5px"></span>
  <span class="mote" style="left:52px;animation-delay:-7s"></span>
  <span class="mote" style="left:20px;animation-delay:-9s;width:7px;height:7px"></span>
  <span class="mote" style="left:40px;animation-delay:-5.5s;width:4px;height:4px"></span>
</div>
<div class="edge edge-r" aria-hidden="true">
  <span class="mote" style="right:8px;animation-delay:-2s"></span>
  <span class="mote" style="right:30px;animation-delay:-6s;width:5px;height:5px"></span>
  <span class="mote" style="right:52px;animation-delay:-3s"></span>
  <span class="mote" style="right:20px;animation-delay:-8s;width:7px;height:7px"></span>
  <span class="mote" style="right:40px;animation-delay:-4.5s;width:4px;height:4px"></span>
</div>

<header class="site">
  <div class="wrap">
    <a class="brand" href="#top">GOLDEN <span>WOK</span></a>
    <nav>
      <a href="#about" data-i18n="nav_about">About</a>
      <a href="#menu" data-i18n="nav_menu">Menu</a>
      <a href="#visit" data-i18n="nav_hours">Hours &amp; Location</a>
      <a href="#visit" data-i18n="nav_contact">Contact</a>
    </nav>
    <div class="lang" role="group" aria-label="Language">
      <button type="button" data-lang="en" class="active">EN</button>
      <button type="button" data-lang="zh">中文</button>
      <button type="button" data-lang="es">ES</button>
      <button type="button" data-lang="fr">FR</button>
    </div>
    <button class="cart-btn" id="cart-open" type="button"><span data-i18n="cart">Cart</span> <span class="cart-count" id="cart-count">0</span></button>
    <a class="btn" href="#menu" data-i18n="order_online">Order Online</a>
  </div>
</header>

<main id="top">

<div class="hero">
  <span class="lantern l1" aria-hidden="true"></span>
  <span class="lantern l2" aria-hidden="true"></span>
  <span class="lantern l3" aria-hidden="true"></span>
  <span class="lantern l4" aria-hidden="true"></span>
  <span class="lantern l5" aria-hidden="true"></span>
  <span class="spark s1" aria-hidden="true"></span>
  <span class="spark s2" aria-hidden="true"></span>
  <span class="spark s3" aria-hidden="true"></span>
  <span class="spark s4" aria-hidden="true"></span>
  <span class="spark s5" aria-hidden="true"></span>
  <span class="spark s6" aria-hidden="true"></span>
  <div class="orbit3d" aria-hidden="true">
    <span class="coin" style="--a:0deg">金</span>
    <span class="coin" style="--a:60deg">福</span>
    <span class="coin" style="--a:120deg">寿</span>
    <span class="coin" style="--a:180deg">嘉</span>
    <span class="coin" style="--a:240deg">迎</span>
    <span class="coin" style="--a:300deg">春</span>
  </div>
  <div class="seal"><span>金</span></div>
  <div class="kicker" data-i18n="kicker">Lexington, Kentucky</div>
  <div class="open-pill" id="open-pill"><span class="dot"></span><span id="open-text"></span></div>
  <h1>Golden <span class="wok">Wok</span></h1>
  <p data-i18n="hero_sub">Traditional Chinese cooking, handcrafted to order in our open kitchen. Szechuan, Hunan, Mandarin and New York style.</p>
  <div class="actions">
    <a class="btn" href="#menu" data-i18n="hero_order">Order Pickup or Delivery</a>
    <a class="btn ghost" href="#menu" data-i18n="hero_menu">View Menu</a>
  </div>
  <div class="lny-wrap" id="lny" aria-label="Lunar New Year" style="margin-top:48px">
    <div>
      <div class="lny-cn" aria-hidden="true">农历新年</div>
      <div class="lny-text"><span id="lny-days">--</span>days until Lunar New Year 2027</div>
      <div class="lny-sub">February 6, 2027 · Year of the Goat</div>
    </div>
    <div>
      <div class="lny-cookie" id="lny-cookie">
        <button class="cookie-btn" id="cookie" type="button" aria-label="Crack a fortune cookie">
          <svg viewBox="0 0 200 120" width="190" height="114" aria-hidden="true">
            <path class="half l" d="M100 14 C48 14 8 46 8 80 C8 102 42 110 100 110 Z" fill="#e6b325" stroke="#7d0f13" stroke-width="3"/>
            <path class="half r" d="M100 14 C152 14 192 46 192 80 C192 102 158 110 100 110 Z" fill="#f9de7a" stroke="#7d0f13" stroke-width="3"/>
            <path d="M52 64 Q100 42 148 64" fill="none" stroke="#b3171c" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>
          </svg>
          <span class="cookie-label">Tap to crack</span>
        </button>
        <div class="paper"><p class="fortune-text" id="fortune-text" aria-live="polite"></p></div>
      </div>
    </div>
  </div>
</div>

<div class="trust-row">
  <div><strong>Cooked to order</strong><span>Made fresh when you order it</span></div>
  <div><strong>Open kitchen</strong><span>Watch the wok from the counter</span></div>
  <div><strong>Pickup ~20 min</strong><span>Delivery about 45 minutes</span></div>
</div>

<div class="cn-strip" aria-hidden="true"><span>金镬中餐</span><i>·</i><span>现点现做</span><i>·</i><span>四川</span><i>·</i><span>湖南</span><i>·</i><span>官府</span><i>·</i><span>纽约风味</span></div>

<section id="about">
  <div class="wrap about-grid">
    <div>
      <h2 class="section-title" data-i18n="about_title">Fresh food, cooked to order</h2>
      <p data-i18n="about_p1">Welcome to Golden Wok, a traditional Chinese restaurant serving Lexington. Every dish is prepared to order in our immaculate, open kitchen, using only the finest and freshest ingredients.</p>
      <p data-i18n="about_p2">We preserve the best time-honored cooking traditions while offering a fresh, flavorful alternative for today's connoisseur. You'll always discover more than you expect.</p>
    </div>
    <div class="pillars">
    </div>
  </div>
</section>

<section id="zodiac">
  <div class="wrap">
    <h2 class="section-title" data-i18n="zod_title">Year of the Horse</h2>
    <p class="lead" data-i18n="zod_p">2026 is the Year of the Horse. Lunar New Year 2027 begins the Year of the Goat.</p>
    <div class="zodiac-grid">
      <div class="zodiac-item"><div class="cn">鼠</div><div class="en">Rat</div></div>
      <div class="zodiac-item"><div class="cn">牛</div><div class="en">Ox</div></div>
      <div class="zodiac-item"><div class="cn">虎</div><div class="en">Tiger</div></div>
      <div class="zodiac-item"><div class="cn">兔</div><div class="en">Rabbit</div></div>
      <div class="zodiac-item"><div class="cn">龙</div><div class="en">Dragon</div></div>
      <div class="zodiac-item"><div class="cn">蛇</div><div class="en">Snake</div></div>
      <div class="zodiac-item current"><div class="cn">马</div><div class="en">Horse</div><span class="badge">2026</span></div>
      <div class="zodiac-item next"><div class="cn">羊</div><div class="en">Goat</div><span class="badge">2027</span></div>
      <div class="zodiac-item"><div class="cn">猴</div><div class="en">Monkey</div></div>
      <div class="zodiac-item"><div class="cn">鸡</div><div class="en">Rooster</div></div>
      <div class="zodiac-item"><div class="cn">狗</div><div class="en">Dog</div></div>
      <div class="zodiac-item"><div class="cn">猪</div><div class="en">Pig</div></div>
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <h2 class="section-title" data-i18n="cu_title">Our cuisines</h2>
    <p class="lead" data-i18n="cu_lead">From bold, numbing Szechuan heat to the gentle, savory sauces of Mandarin cooking, there is something for every palate.</p>
    <div class="cuisines">
      <div class="cuisine tilt"><div class="glyph">辣</div><h3 data-i18n="cu1_t">Szechuan</h3><p data-i18n="cu1_p">Bold, numbing spice and chili-forward flavor.</p></div>
      <div class="cuisine tilt"><div class="glyph">湘</div><h3 data-i18n="cu2_t">Hunan</h3><p data-i18n="cu2_p">Fiery, savory dishes with a smoky edge.</p></div>
      <div class="cuisine tilt"><div class="glyph">京</div><h3 data-i18n="cu3_t">Mandarin</h3><p data-i18n="cu3_p">Delicate sauces and balanced, classic cooking.</p></div>
      <div class="cuisine tilt"><div class="glyph">NY</div><h3 data-i18n="cu4_t">New York Style</h3><p data-i18n="cu4_p">Crowd favorites: egg rolls, lo mein and sweet and sour.</p></div>
    </div>
  </div>
</section>

<section class="alt" id="favorites">
  <div class="wrap">
        <h2 class="section-title">Start here</h2>
    <p class="lead">A few dishes guests come back for. Tap any card to see it on the menu.</p>
    <div class="fav-grid">
      <a class="fav-card" href="#menu"><span class="fav-badge">Popular</span><h3>Sweet &amp; Sour Chicken</h3><p>Crispy chicken in a bright, tangy sauce.</p><span class="fav-price">from $7.85</span></a>
      <a class="fav-card" href="#menu"><span class="fav-badge">Popular</span><h3>General Tso's Chicken</h3><p>Crispy chicken with a lightly sweet, spicy glaze.</p><span class="fav-price">$12.85</span></a>
      <a class="fav-card" href="#menu"><span class="fav-badge">Popular</span><h3>Kung Po Chicken</h3><p>Peanuts, chili and a little heat, stir-fried.</p><span class="fav-price">$11.85</span></a>
      <a class="fav-card" href="#menu"><span class="fav-badge">Popular</span><h3>House Special Fried Rice</h3><p>A satisfying favorite for the whole table.</p><span class="fav-price">from $7.65</span></a>
    </div>
  </div>
</section>

<section id="menu">
  <div class="wrap">
    <h2 class="section-title" data-i18n="menu_title">Our Menu</h2>
    <p class="lead" data-i18n="menu_lead">Prices are as listed on our online menu. Items marked (+) are priced with rice. The restaurant confirms the final total.</p>
    <div class="menu-tabs" role="tablist">
      <button class="active" data-tab="all" data-i18n="tab_all">All</button>
      <button data-tab="starters" data-i18n="tab_starters">Appetizers &amp; Soups</button>
      <button data-tab="rice" data-i18n="tab_rice">Rice &amp; Noodles</button>
      <button data-tab="entrees" data-i18n="tab_entrees">Entrées</button>
      <button data-tab="specialties" data-i18n="tab_specialties">Chef's Specialties</button>
      <button data-tab="combos" data-i18n="tab_combos">Combinations</button>
    </div>
    <div class="menu-grid" id="menu-grid"></div>
    <p class="menu-foot" data-i18n="menu_foot">Pickup estimate: about 20 minutes. Delivery: about 45 minutes. Delivery fee $3 within 4 miles, $15 minimum.</p>
  </div>
</section>

<section class="how" id="how">
  <div class="wrap">
    <h2 class="section-title">Order in three steps</h2>
    <div class="how-grid">
      <div><span class="num">1</span><h3>Pick your dishes</h3><p>Browse the menu and tap + to add each item to your order.</p></div>
      <div><span class="num">2</span><h3>Choose pickup or delivery</h3><p>Pickup takes about 20 minutes. Delivery takes about 45 minutes.</p></div>
      <div><span class="num">3</span><h3>Pay securely</h3><p>Finish on our secure online ordering page. Tax is added at payment.</p></div>
    </div>
  </div>
</section>

<section class="alt" id="visit">
  <div class="wrap">
    <h2 class="section-title" data-i18n="visit_title">Hours</h2>
    <div class="info-grid">
      <div class="card">
        <table class="hours" id="hours"></table>
        <p class="fine" data-i18n="hours_fine">Pickup and delivery hours are the same. Hours may change on holidays.</p>
      </div>
    </div>
  </div>
</section>




<section id="find">
  <div class="wrap">
    <h2 class="section-title" data-i18n="find_title">Our location</h2>
    <p class="lead">3101 Richmond Road, Suite 302, Lexington, KY 40509</p>
    <a class="map-link" href="https://www.google.com/maps/search/?api=1&amp;query=3101+Richmond+Road+Suite+302+Lexington+KY+40509" target="_blank" rel="noopener">
      <span class="map-pin" aria-hidden="true">📍</span>
      <span><strong>3101 Richmond Road, Suite 302</strong><span data-i18n="directions">Get Directions</span> →</span>
    </a>
  </div>
</section>

<section class="alt" id="gallery">
  <div class="wrap">
    <h2 class="section-title" data-i18n="gal_title">A look inside</h2>
    <div class="gallery">
      <div class="tile" data-i18n="tile1">Dish photo</div>
      <div class="tile" data-i18n="tile2">Open kitchen</div>
      <div class="tile" data-i18n="tile3">Dining room</div>
      <div class="tile" data-i18n="tile4">Our team</div>
    </div>
    <p class="gallery-note" data-i18n="gal_note">Replace these placeholder tiles with real photos of your food, kitchen and dining room.</p>
  </div>
</section>

<section id="faq">
  <div class="wrap">
    <h2 class="section-title" data-i18n="faq_title">Frequently asked</h2>
    <div class="faq">
      <details open><summary data-i18n="q1">Do you deliver?</summary><p data-i18n="a1">Yes. Delivery is available within 4 miles for a $3 fee, with a $15 minimum order. Pickup is also available.</p></details>
      <details><summary data-i18n="q2">How long does it take?</summary><p data-i18n="a2">Pickup is about 20 minutes and delivery is about 45 minutes. Times can change during busy periods.</p></details>
      <details><summary data-i18n="q3">How do I pay?</summary><p data-i18n="a3">Payment is completed on our secure online ordering page. Tax is added at payment.</p></details>
      <details><summary data-i18n="q4">Can I request a spice level or note an allergy?</summary><p data-i18n="a4">Yes. Add it in the special instructions when you order, or call us. Please tell us about any allergies before you order.</p></details>
      <details><summary data-i18n="q5">Are your hours different on holidays?</summary><p data-i18n="a5">Yes, sometimes. Check the hours on this page or call ahead before you visit.</p></details>
    </div>
  </div>
</section>

<section class="rev-cn" id="reviews">
  <div class="wrap">
    <h2 class="section-title" data-i18n="rev_title">Tell us how we did</h2>
    <p class="lead" data-i18n="rev_p">Your feedback helps us keep every dish cooked to order at its best. Read what others say or share your own.</p>
    <p class="cn-line" aria-hidden="true">好评如潮 · 口口相传</p>
    <div class="rev-grid">
      <a class="rev-card" href="https://www.google.com/maps/search/?api=1&amp;query=Golden+Wok+3101+Richmond+Road+Suite+302+Lexington+KY+40509" target="_blank" rel="noopener">
        <div class="glyph seal">好</div>
        <h3 data-i18n="rev_card1_t">Google reviews</h3>
        <p data-i18n="rev_card1_p">See what guests say on Google Maps and share your own experience.</p>
        <span class="go" data-i18n="rev_go">Read more →</span>
      </a>
      <a class="rev-card" href="https://www.yelp.com/search?find_desc=Golden+Wok&amp;find_loc=Lexington%2C+KY" target="_blank" rel="noopener">
        <div class="glyph seal">赞</div>
        <h3 data-i18n="rev_card2_t">Yelp reviews</h3>
        <p data-i18n="rev_card2_p">Read reviews and browse photos from our diners on Yelp.</p>
        <span class="go" data-i18n="rev_go">Read more →</span>
      </a>
      <a class="rev-card" href="#visit">
        <div class="glyph seal">言</div>
        <h3 data-i18n="rev_card3_t">Tell us directly</h3>
        <p data-i18n="rev_card3_p">Have feedback or an idea? Call us at (859) 266-0538 and we will listen.</p>
        <span class="go" data-i18n="rev_go2">Get in touch →</span>
      </a>
    </div>
  </div>
</section>

<section class="alt" id="account">
  <div class="wrap">
    <h2 class="section-title" data-i18n="acc_title">Log in or create an account</h2>
    <p class="lead" data-i18n="acc_p">Save your details for faster ordering.</p>
    <div class="acc-grid">
      <div class="acc-card">
        <h3 data-i18n="acc_login_t">Returning customer?</h3>
        <p data-i18n="acc_login_p">Log in to see your saved details.</p>
        <a class="btn" href="https://www.goldenwoklexington.com/login" target="_blank" rel="noopener" data-i18n="acc_login_btn">Log in</a>
        <p class="fine"><a href="https://www.goldenwoklexington.com/login" target="_blank" rel="noopener" data-i18n="login_forgot">Forgot password?</a></p>
      </div>
      <div class="acc-card acc-new">
        <h3 data-i18n="acc_new_t">First time here?</h3>
        <ul class="acc-list">
          <li data-i18n="acc_b1">Save your addresses for faster checkout</li>
          <li data-i18n="acc_b2">See your past orders</li>
          <li data-i18n="acc_b3">Get exclusive deals and coupons</li>
        </ul>
        <a class="btn" href="https://www.goldenwoklexington.com/login" target="_blank" rel="noopener" data-i18n="acc_btn">Create account</a>
      </div>
    </div>
  </div>
</section>



</main>

<!-- Cart -->
<div class="overlay" id="cart-modal" role="dialog" aria-modal="true" aria-labelledby="cart-title">
  <div class="panel">
    <button class="close" type="button" data-close="cart-modal" aria-label="Close">&times;</button>
    <h2 id="cart-title" data-i18n="cart_title">Your order</h2>
    <div id="cart-lines"></div>
    <div class="totals" id="cart-totals"></div>
    <p class="fine" id="cart-empty-note"></p>
    <p style="margin-top:16px"><button class="btn" id="go-checkout" type="button" data-i18n="checkout">Checkout</button></p>
  </div>
</div>

<!-- Checkout -->
<div class="overlay" id="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
  <div class="panel">
    <button class="close" type="button" data-close="checkout-modal" aria-label="Close">&times;</button>
    <div class="co-seal" aria-hidden="true">结</div>
    <h2 id="checkout-title" data-i18n="checkout">Checkout</h2>
    <form id="checkout-form" novalidate>
      <div class="form-row">
        <span class="label" data-i18n="how">How would you like it?</span>
        <div class="radio-row">
          <label><input type="radio" name="fulfil" value="pickup" checked><span data-i18n="pickup_opt">Pickup (about 20 min)</span></label>
          <label><input type="radio" name="fulfil" value="delivery"><span data-i18n="delivery_opt">Delivery (about 45 min)</span></label>
        </div>
      </div>
      <div class="form-row"><label for="f-name" data-i18n="f_name">Name</label><input id="f-name" autocomplete="name"></div>
      <div class="form-row"><label for="f-phone" data-i18n="f_phone">Phone</label><input id="f-phone" type="tel" autocomplete="tel"></div>
      <div class="form-row hidden" id="addr-row"><label for="f-addr" data-i18n="f_addr">Delivery address</label><input id="f-addr" autocomplete="street-address"></div>
      <div class="form-row">
        <label for="f-time" data-i18n="f_when">When</label>
        <select id="f-time">
          <option value="asap" data-i18n="when_asap">As soon as possible</option>
          <option value="30" data-i18n="when_30">In 30 minutes</option>
          <option value="60" data-i18n="when_60">In 1 hour</option>
        </select>
      </div>
      <div class="form-row"><label for="f-notes" data-i18n="f_notes">Special instructions (optional)</label><textarea id="f-notes" rows="2" maxlength="100"></textarea></div>
      <div class="form-row">
        <span class="label" data-i18n="tip_title">Tip your team</span>
        <div class="radio-row tip-row">
          <label><input type="radio" name="tip" value="10"><span>10%</span></label>
          <label><input type="radio" name="tip" value="15"><span>15%</span></label>
          <label><input type="radio" name="tip" value="20" checked><span>20%</span> <small class="rec-small" data-i18n="tip_rec">Recommended</small></label>
          <label><input type="radio" name="tip" value="25"><span>25%</span></label>
          <label><input type="radio" name="tip" value="custom"><span data-i18n="tip_custom">Custom</span></label>
        </div>
      </div>
      <div class="form-row hidden" id="tip-custom-row"><label for="tip-custom" data-i18n="tip_amount">Tip</label><input id="tip-custom" type="number" min="0" step="0.01" placeholder="0.00"></div>
      <div class="totals" id="checkout-totals"></div>
      <p class="form-error" id="form-error"></p>
      <p class="fine" data-i18n="pay_note">Payment is completed on the restaurant's secure online ordering page. This page does not collect card details. Tax is added at payment.</p>
      <p><button class="btn" type="submit" id="pay-btn" data-i18n="continue_pay">Continue to payment</button></p>
    </form>
    <div id="thanks" class="hidden">
      <h3 style="margin-bottom:8px;" data-i18n="summary_ready">Order summary ready</h3>
      <p class="fine" id="copy-status"></p>
      <textarea class="order-text" id="order-text" readonly></textarea>
      <p><a class="btn" href="https://www.goldenwoklexington.com/menu" target="_blank" rel="noopener" data-i18n="open_pay">Open ordering page to pay</a></p>
    </div>
  </div>
</div>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-col">
        <div class="brand">GOLDEN <span>WOK</span></div>
        <div>3101 Richmond Road, Suite 302<br>Lexington, KY 40509</div>
        <div><a href="tel:+18592660538">(859) 266-0538</a></div>
         <div class="foot-hours" data-i18n="f_hrs">Tue–Thu & Sun 11 AM–9:30 PM · Fri–Sat 11 AM–10 PM · Closed Mon</div>
      </div>
      <div class="foot-col foot-links">
        <a href="#menu" data-i18n="nav_menu">Menu</a>
        <a href="#visit" data-i18n="f_hours">Hours</a>
        <a href="#contact" data-i18n="nav_contact">Contact</a>
      </div>
      <div class="foot-col foot-links">
        <a href="https://www.goldenwoklexington.com/menu" target="_blank" rel="noopener" data-i18n="con_order">Order Online</a>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=3101+Richmond+Road+Suite+302+Lexington+KY+40509" target="_blank" rel="noopener" data-i18n="directions">Get Directions</a>
        <a href="https://www.goldenwoklexington.com/coupons" target="_blank" rel="noopener" data-i18n="deals_btn">See coupons</a>
         <a href="#reviews" data-i18n="rev_eyebrow">Reviews</a>
      </div>
    </div>
    <div class="foot-base">&copy; <span id="year"></span> Golden Wok. <span data-i18n="rights">All rights reserved.</span></div>
  </div>
</footer>

<nav class="mobile-bar" aria-label="Quick actions">
  <a href="tel:+18592660538" data-i18n="m_call">Call (859) 266-0538</a>
  <a href="https://www.goldenwoklexington.com/menu" target="_blank" rel="noopener" data-i18n="m_order">Order online</a>
</nav>

<script>
// ================= Language strings =================
const I18N = {
  en: {
    nav_about: "About", nav_menu: "Menu", nav_hours: "Hours & Location", nav_contact: "Contact", f_hours: "Hours",
    cart: "Cart", order_online: "Order Online", kicker: "Lexington, Kentucky",
    hero_sub: "Traditional Chinese cooking, handcrafted to order in our open kitchen. Szechuan, Hunan, Mandarin and New York style.",
    hero_order: "Order Pickup or Delivery", hero_menu: "View Menu",
    open_now: "Open now · until {t}", closed_today: "Closed today · open Tuesday at 11 AM", closed_now: "Closed now · opens 11 AM",
    t_930: "9:30 PM", t_10: "10:00 PM",
    about_eyebrow: "Our Story", about_title: "Fresh food, cooked to order",
    about_p1: "Welcome to Golden Wok, a traditional Chinese restaurant serving Lexington. Every dish is prepared to order in our immaculate, open kitchen, using only the finest and freshest ingredients.",
    about_p2: "We preserve the best time-honored cooking traditions while offering a fresh, flavorful alternative for today's connoisseur. You'll always discover more than you expect.",
    p1_t: "Cooked to order", p1_p: "Nothing sits under a heat lamp. Each plate is made when you order it.",
    p2_t: "Open kitchen", p2_p: "Clean, immaculate and transparent, from the wok to your table.",
    p3_t: "Four regional styles", p3_p: "Szechuan, Hunan, Mandarin and New York style under one roof.",
    cu_eyebrow: "What We Serve", cu_title: "Our cuisines",
    cu_lead: "From bold, numbing Szechuan heat to the gentle, savory sauces of Mandarin cooking, there is something for every palate.",
    cu1_t: "Szechuan", cu1_p: "Bold, numbing spice and chili-forward flavor.",
    cu2_t: "Hunan", cu2_p: "Fiery, savory dishes with a smoky edge.",
    cu3_t: "Mandarin", cu3_p: "Delicate sauces and balanced, classic cooking.",
    cu4_t: "New York Style", cu4_p: "Crowd favorites: egg rolls, lo mein and sweet and sour.",
    menu_title: "Our Menu",
    menu_lead: "Prices are as listed on our online menu. Items marked (+) are priced with rice. The restaurant confirms the final total.",
    tab_all: "All", tab_starters: "Appetizers & Soups", tab_rice: "Rice & Noodles", tab_entrees: "Entrées", tab_specialties: "Chef's Specialties", tab_combos: "Combinations",
    menu_foot: "Pickup estimate: about 20 minutes. Delivery: about 45 minutes. Delivery fee $3 within 4 miles, $15 minimum.",
    sec_appetizers: "Appetizers", sec_soups: "Soups", sec_fried: "Fried Rice", sec_chow: "Chow Mein", sec_lo: "Lo Mein", sec_mei: "Chow Mei Fun", sec_egg: "Egg Foo Young",
    sec_chicken: "Chicken", sec_pork: "Pork", sec_beef: "Beef", sec_seafood: "Seafood", sec_chef: "Chef's Specialties", sec_combo: "Combination Platters",
    note_soups: "Soups with noodles are available.", note_chow: "Served with dry noodles and white rice.", note_lo: "Soft noodles.",
    note_rice: "Served with white rice.", note_combo: "Served with egg roll and fried rice.",
    visit_eyebrow: "Visit Us", visit_title: "Hours", hours_title: "Hours",
    hours_fine: "Pickup and delivery hours are the same. Hours may change on holidays.",
    loc_title: "Find us", svc_dine: "Dine-in", svc_pickup: "Pickup", svc_delivery: "Delivery (within 4 miles)", directions: "Get Directions",
    closed: "Closed", day_mon: "Monday", day_tue: "Tuesday", day_wed: "Wednesday", day_thu: "Thursday", day_fri: "Friday", day_sat: "Saturday", day_sun: "Sunday",
    find_eyebrow: "Find us", find_title: "Our location",
    deals_title: "Coupons & specials", deals_p: "Check our current coupons before you order and save on your next pickup or delivery.", deals_btn: "See coupons",
    cat_eyebrow: "Groups & events", cat_title: "Feeding a crowd?",
    cat_p: "Planning a family dinner, office lunch or party? Call us at (859) 266-0538 to talk through large orders before you come in.",
    gal_eyebrow: "Gallery", gal_title: "A look inside", tile1: "Dish photo", tile2: "Open kitchen", tile3: "Dining room", tile4: "Our team",
    gal_note: "Replace these placeholder tiles with real photos of your food, kitchen and dining room.",
    faq_eyebrow: "Questions", faq_title: "Frequently asked",
    q1: "Do you deliver?", a1: "Yes. Delivery is available within 4 miles for a $3 fee, with a $15 minimum order. Pickup is also available.",
    q2: "How long does it take?", a2: "Pickup is about 20 minutes and delivery is about 45 minutes. Times can change during busy periods.",
    q3: "How do I pay?", a3: "Payment is completed on our secure online ordering page. Tax is added at payment.",
    q4: "Can I request a spice level or note an allergy?", a4: "Yes. Add it in the special instructions when you order, or call us. Please tell us about any allergies before you order.",
    q5: "Are your hours different on holidays?", a5: "Yes, sometimes. Check the hours on this page or call ahead before you visit.",
    con_eyebrow: "Get In Touch", con_title: "Ready to order?", con_p: "Order online for pickup or delivery, or call us directly and we'll take care of you.",
    con_order: "Order Online", con_call: "Call (859) 266-0538",
    band_title: "Hungry? We're cooking it fresh.", band_p: "Pickup or delivery, straight from our wok to your door.", band_btn: "Start Your Order",
    cart_title: "Your order", cart_empty: "Your cart is empty. Add items from the menu.",
    cart_plus: "Items marked (+) may have an extra charge for rice. The restaurant confirms the final total.",
    each: "{p} each", remove_one: "Remove one", add_one: "Add one", add_label: "Add {n} to order",
    checkout: "Checkout", subtotal: "Subtotal", delivery_fee: "Delivery fee", est_total: "Estimated total (before tax)",
    how: "How would you like it?", pickup_opt: "Pickup (about 20 min)", delivery_opt: "Delivery (about 45 min)",
    f_name: "Name", f_phone: "Phone", f_addr: "Delivery address", f_when: "When", f_notes: "Special instructions (optional)",
    when_asap: "As soon as possible", when_30: "In 30 minutes", when_60: "In 1 hour",
    pay_note: "Payment is completed on the restaurant's secure online ordering page. This page does not collect card details. Tax is added at payment.",
    continue_pay: "Continue to payment", summary_ready: "Order summary ready", open_pay: "Open ordering page to pay",
    copied: "Copied to your clipboard. Open the ordering page, paste or re-enter these items, and pay there.",
    copy_manual: "Copy the summary below, then open the ordering page to pay.",
    err_name: "Please enter your name.", err_phone: "Please enter a valid phone number.", err_addr: "Please enter a delivery address.",
    err_min: "Delivery minimum is {min}. Add {more} more, or choose pickup.",
    f_hrs: "Tue–Thu & Sun 11 AM–9:30 PM · Fri–Sat 11 AM–10 PM · Closed Mon", rev_eyebrow: "Reviews", rev_title: "Tell us how we did", rev_p: "Your feedback helps us keep every dish cooked to order at its best. Read what others say or share your own.", rev_google: "Read or write reviews on Google", rev_yelp: "Review us on Yelp", rev_card1_t: "Google reviews", rev_card1_p: "See what guests say on Google Maps and share your own experience.", rev_card2_t: "Yelp reviews", rev_card2_p: "Read reviews and browse photos from our diners on Yelp.", rev_card3_t: "Tell us directly", rev_card3_p: "Have feedback or an idea? Call us at (859) 266-0538 and we will listen.", rev_go: "Read more →", rev_go2: "Get in touch →",
    zod_eyebrow: "Chinese zodiac", zod_title: "Year of the Horse", zod_p: "2026 is the Year of the Horse. Lunar New Year 2027 begins the Year of the Goat.",
    tip_eyebrow: "Tipping", tip_title: "Tip your team", tip_p: "Pick a percentage and enter your subtotal to see the amount.", tip_bill: "Subtotal (before tax)", tip_rec: "Recommended", tip_amount: "Tip", tip_total: "Total", tip_note: "Add your tip on our secure ordering page when you check out.",
    tip_custom: "Custom",
    acc_eyebrow: "Your account", acc_title: "Log in or create an account", acc_p: "Save your details for faster ordering.", acc_login_t: "Returning customer?", acc_login_p: "Log in to see your saved details.", acc_login_btn: "Log in", acc_new_t: "First time here?", acc_b1: "Save your addresses for faster checkout", acc_b2: "See your past orders", acc_b3: "Get exclusive deals and coupons", acc_btn: "Create account",
    login_eyebrow: "Member login", login_title: "Login", login_p: "Sign in to save your details and see past orders.", login_note: "You'll sign in securely on our account page.", login_btn: "Sign in", login_forgot: "Forgot password?",
    rights: "All rights reserved.", m_call: "Call (859) 266-0538", m_order: "Order online",
  },
  zh: {
    nav_about: "关于我们", nav_menu: "菜单", nav_hours: "营业时间", nav_contact: "联系我们", f_hours: "营业时间",
    cart: "购物车", order_online: "网上点餐", kicker: "肯塔基州 列克星敦",
    hero_sub: "传统中式烹饪，开放式厨房现点现做。四川、湖南、官府与纽约风味。",
    hero_order: "自取或外送", hero_menu: "查看菜单",
    open_now: "营业中 · 营业至 {t}", closed_today: "今日休息 · 周二 11:00 开门", closed_now: "现在打烊 · 11:00 开门",
    t_930: "晚上 9:30", t_10: "晚上 10:00",
    about_eyebrow: "我们的故事", about_title: "新鲜食材，现点现做",
    about_p1: "欢迎光临金镬中餐厅（Golden Wok），这是一家位于列克星敦的传统中式餐厅。每道菜都在我们洁净的开放式厨房现场烹制，只使用最优质、最新鲜的食材。",
    about_p2: "我们传承经典的烹饪传统，为追求美味的食客带来新鲜、有风味的选择。您总能品尝到超出预期的美味。",
    p1_t: "现点现做", p1_p: "绝不让菜品在保温灯下等候，每一份都是您点单后才烹制。",
    p2_t: "开放式厨房", p2_p: "从锅到餐桌，干净、透明。",
    p3_t: "四大地方风味", p3_p: "四川、湖南、官府与纽约风味，同在一店。",
    cu_eyebrow: "招牌风味", cu_title: "我们的菜系",
    cu_lead: "从浓烈麻辣的四川风味，到温润鲜美的官府菜，总有一款适合您的口味。",
    cu1_t: "四川", cu1_p: "浓郁麻辣，层次鲜明。",
    cu2_t: "湖南", cu2_p: "香辣鲜咸，带有烟熏风味。",
    cu3_t: "官府", cu3_p: "酱汁细腻，口味均衡，经典传统。",
    cu4_t: "纽约风味", cu4_p: "人气之选：春卷、捞面与糖醋菜。",
    menu_eyebrow: "菜单", menu_title: "我们的菜单",
    menu_lead: "价格以网上菜单为准。标有 (+) 的菜品需加收米饭费用，最终价格以餐厅确认为准。",
    tab_all: "全部", tab_starters: "开胃菜与汤", tab_rice: "炒饭与面", tab_entrees: "主菜", tab_specialties: "招牌菜", tab_combos: "套餐",
    menu_foot: "自取约 20 分钟，外送约 45 分钟。外送费 $3（4 英里内），最低消费 $15。",
    sec_appetizers: "开胃菜", sec_soups: "汤", sec_fried: "炒饭", sec_chow: "炒面", sec_lo: "捞面", sec_mei: "炒米粉", sec_egg: "芙蓉蛋",
    sec_chicken: "鸡", sec_pork: "猪肉", sec_beef: "牛肉", sec_seafood: "海鲜", sec_chef: "招牌菜", sec_combo: "套餐",
    note_soups: "可加面条。", note_chow: "配干面与白饭。", note_lo: "软面。",
    note_rice: "配白饭。", note_combo: "配春卷与炒饭。",
    visit_eyebrow: "欢迎光临", visit_title: "营业时间与位置", hours_title: "营业时间",
    hours_fine: "自取与外送时间相同。节假日时间可能有变化。",
    loc_title: "餐厅位置", svc_dine: "堂食", svc_pickup: "自取", svc_delivery: "外送（4 英里内）", directions: "获取路线",
    closed: "休息", day_mon: "周一", day_tue: "周二", day_wed: "周三", day_thu: "周四", day_fri: "周五", day_sat: "周六", day_sun: "周日",
    find_eyebrow: "找到我们", find_title: "餐厅位置",
    deals_title: "优惠券与特价", deals_p: "下单前请查看最新优惠券，自取或外送都能省钱。", deals_btn: "查看优惠券",
    cat_eyebrow: "团体与活动", cat_title: "人数较多？",
    cat_p: "家庭聚餐、办公午餐或派对？请致电 (859) 266-0538，来店前提前沟通大额订单。",
    gal_eyebrow: "图集", gal_title: "店内一瞥", tile1: "菜品照片", tile2: "开放式厨房", tile3: "用餐区", tile4: "我们的团队",
    gal_note: "请将这些占位图替换为您餐厅菜品、厨房和用餐区的真实照片。",
    faq_eyebrow: "常见问题", faq_title: "常见问题解答",
    q1: "提供外送吗？", a1: "提供外送。4 英里范围内收取 $3 外送费，最低消费 $15。也可以自取。",
    q2: "需要多长时间？", a2: "自取约 20 分钟，外送约 45 分钟。高峰期时间可能延长。",
    q3: "如何付款？", a3: "付款在我们安全的网上点餐页面完成。税费在付款时加收。",
    q4: "可以备注辣度或过敏信息吗？", a4: "可以。请在下单时的特殊要求中注明，或致电告知。点餐前请告诉我们任何过敏情况。",
    q5: "节假日营业时间会有变化吗？", a5: "有时会有变化。请查看本页营业时间，或来店前致电确认。",
    con_eyebrow: "联系我们", con_title: "准备好点餐了吗？", con_p: "可在网上下单自取或外送，也可以直接致电我们。",
    con_order: "网上点餐", con_call: "致电 (859) 266-0538",
    band_title: "饿了？我们正在现场烹饪。", band_p: "自取或外送，从锅直送到您家门口。", band_btn: "开始点餐",
    cart_title: "您的订单", cart_empty: "购物车是空的，请从菜单中添加菜品。",
    cart_plus: "标有 (+) 的菜品可能需加收米饭费用，最终价格以餐厅确认为准。",
    each: "{p} / 份", remove_one: "减少一份", add_one: "增加一份", add_label: "将{n}加入订单",
    checkout: "结账", subtotal: "小计", delivery_fee: "外送费", est_total: "预计总价（不含税）",
    how: "取餐方式", pickup_opt: "自取（约 20 分钟）", delivery_opt: "外送（约 45 分钟）",
    f_name: "姓名", f_phone: "电话", f_addr: "外送地址", f_when: "取餐时间", f_notes: "特殊要求（选填）",
    when_asap: "尽快", when_30: "30 分钟后", when_60: "1 小时后",
    pay_note: "付款在餐厅安全的网上点餐页面完成。本页面不收集银行卡信息。税费在付款时加收。",
    continue_pay: "继续付款", summary_ready: "订单摘要已生成", open_pay: "打开点餐页面付款",
    copied: "已复制到剪贴板。请打开点餐页面，粘贴或重新输入这些菜品，并在那里付款。",
    copy_manual: "请复制下方摘要，然后打开点餐页面付款。",
    err_name: "请输入姓名。", err_phone: "请输入有效的电话号码。", err_addr: "请输入外送地址。",
    err_min: "外送最低消费为 {min}，还需 {more}，或选择自取。",
    f_hrs: "周二至周四、周日 11:00–21:30 · 周五至周六 11:00–22:00 · 周一休息", rev_eyebrow: "顾客评价", rev_title: "您的评价很重要", rev_p: "您的反馈帮助我们让每一道菜都保持最佳风味。欢迎阅读其他顾客的评价，或分享您的体验。", rev_google: "在 Google 上阅读或撰写评价", rev_yelp: "在 Yelp 上评价我们", rev_card1_t: "Google 评价", rev_card1_p: "在 Google 地图上查看顾客评价，分享您的用餐体验。", rev_card2_t: "Yelp 评价", rev_card2_p: "在 Yelp 上阅读评价并浏览顾客照片。", rev_card3_t: "直接告诉我们", rev_card3_p: "有任何建议或想法？欢迎致电 (859) 266-0538，我们期待您的反馈。", rev_go: "查看更多 →", rev_go2: "联系我们 →",
    zod_eyebrow: "生肖", zod_title: "马年大吉", zod_p: "2026 年是丙午马年。 2027 年农历新年开启羊年。",
    tip_eyebrow: "小费", tip_title: "感谢您的小费", tip_p: "选择百分比并输入小计金额，即可查看小费数额。", tip_bill: "小计（不含税）", tip_rec: "推荐", tip_amount: "小费", tip_total: "合计", tip_note: "请在安全的网上点餐页面结账时添加小费。",
    tip_custom: "自定义",
    acc_eyebrow: "我的账户", acc_title: "登录或创建账户", acc_p: "保存您的信息，下单更快捷。", acc_login_t: "老顾客？", acc_login_p: "登录以查看已保存的信息。", acc_login_btn: "登录", acc_new_t: "首次光临？", acc_b1: "保存地址，结账更快", acc_b2: "查看历史订单", acc_b3: "获取专属优惠与优惠券", acc_btn: "创建账户",
    login_eyebrow: "会员登录", login_title: "登录", login_p: "登录以保存您的信息并查看历史订单。", login_note: "将在我们的安全账户页面完成登录。", login_btn: "登录", login_forgot: "忘记密码？",
    rights: "版权所有。", m_call: "致电 (859) 266-0538", m_order: "网上点餐",
  },
  es: {
    nav_about: "Nosotros", nav_menu: "Menú", nav_hours: "Horario y ubicación", nav_contact: "Contacto", f_hours: "Horario",
    cart: "Carrito", order_online: "Pedir en línea", kicker: "Lexington, Kentucky",
    hero_sub: "Cocina china tradicional, preparada al momento en nuestra cocina abierta. Estilo Szechuan, Hunan, Mandarín y Nueva York.",
    hero_order: "Pedido para recoger o entrega", hero_menu: "Ver menú",
    open_now: "Abierto ahora · hasta {t}", closed_today: "Cerrado hoy · abrimos el martes a las 11:00", closed_now: "Cerrado ahora · abrimos a las 11:00",
    t_930: "9:30 p. m.", t_10: "10:00 p. m.",
    about_eyebrow: "Nuestra historia", about_title: "Comida fresca, preparada al momento",
    about_p1: "Bienvenido a Golden Wok, un restaurante chino tradicional en Lexington. Cada plato se prepara al momento en nuestra cocina abierta e impecable, con los ingredientes más frescos y de mejor calidad.",
    about_p2: "Conservamos las mejores tradiciones culinarias de siempre y ofrecemos una opción fresca y sabrosa para el paladar más exigente. Siempre descubrirá más de lo que espera.",
    p1_t: "Preparado al momento", p1_p: "Nada espera bajo una lámpara calefactora. Cada plato se prepara cuando lo pide.",
    p2_t: "Cocina abierta", p2_p: "Limpia, impecable y transparente, desde el wok hasta su mesa.",
    p3_t: "Cuatro estilos regionales", p3_p: "Szechuan, Hunan, Mandarín y Nueva York bajo un mismo techo.",
    cu_eyebrow: "Lo que servimos", cu_title: "Nuestras cocinas",
    cu_lead: "Desde el picante intenso de Szechuan hasta las salsas suaves de la cocina mandarina, hay algo para cada paladar.",
    cu1_t: "Szechuan", cu1_p: "Picante intenso con sabor a chile y pimienta.",
    cu2_t: "Hunan", cu2_p: "Platos picantes y sabrosos con un toque ahumado.",
    cu3_t: "Mandarín", cu3_p: "Salsas delicadas y cocina clásica equilibrada.",
    cu4_t: "Estilo Nueva York", cu4_p: "Favoritos: rollitos de primavera, lo mein y agridulce.",
    menu_eyebrow: "Menú", menu_title: "Nuestro menú",
    menu_lead: "Los precios son los del menú en línea. Los platos marcados (+) tienen cargo adicional por arroz. El restaurante confirma el total final.",
    tab_all: "Todo", tab_starters: "Entradas y sopas", tab_rice: "Arroces y fideos", tab_entrees: "Platos fuertes", tab_specialties: "Especialidades del chef", tab_combos: "Combinaciones",
    menu_foot: "Recogida: unos 20 minutos. Entrega: unos 45 minutos. Cargo de entrega $3 dentro de 4 millas, pedido mínimo $15.",
    sec_appetizers: "Entradas", sec_soups: "Sopas", sec_fried: "Arroz frito", sec_chow: "Chow mein", sec_lo: "Lo mein", sec_mei: "Chow mei fun", sec_egg: "Egg foo young",
    sec_chicken: "Pollo", sec_pork: "Cerdo", sec_beef: "Res", sec_seafood: "Mariscos", sec_chef: "Especialidades del chef", sec_combo: "Combinados",
    note_soups: "Se pueden pedir con fideos.", note_chow: "Servido con fideos secos y arroz blanco.", note_lo: "Fideos suaves.",
    note_rice: "Servido con arroz blanco.", note_combo: "Servido con rollito de primavera y arroz frito.",
    visit_eyebrow: "Visítenos", visit_title: "Horario y ubicación", hours_title: "Horario",
    hours_fine: "El horario de recogida y entrega es el mismo. Puede cambiar en días festivos.",
    loc_title: "Encuéntranos", svc_dine: "Comer aquí", svc_pickup: "Recogida", svc_delivery: "Entrega (dentro de 4 millas)", directions: "Cómo llegar",
    closed: "Cerrado", day_mon: "Lunes", day_tue: "Martes", day_wed: "Miércoles", day_thu: "Jueves", day_fri: "Viernes", day_sat: "Sábado", day_sun: "Domingo",
    find_eyebrow: "Encuéntranos", find_title: "Nuestra ubicación",
    deals_title: "Cupones y ofertas", deals_p: "Revise nuestros cupones vigentes antes de pedir y ahorre en su próxima recogida o entrega.", deals_btn: "Ver cupones",
    cat_eyebrow: "Grupos y eventos", cat_title: "¿Cocinando para un grupo?",
    cat_p: "¿Planea una cena familiar, un almuerzo de oficina o una fiesta? Llámenos al (859) 266-0538 para organizar pedidos grandes antes de venir.",
    gal_eyebrow: "Galería", gal_title: "Un vistazo al interior", tile1: "Foto de platillo", tile2: "Cocina abierta", tile3: "Comedor", tile4: "Nuestro equipo",
    gal_note: "Reemplace estos espacios con fotos reales de su comida, cocina y comedor.",
    faq_eyebrow: "Preguntas", faq_title: "Preguntas frecuentes",
    q1: "¿Hacen entregas a domicilio?", a1: "Sí. La entrega cubre un radio de 4 millas con un cargo de $3 y un pedido mínimo de $15. También hay recogida.",
    q2: "¿Cuánto tarda?", a2: "La recogida tarda unos 20 minutos y la entrega unos 45 minutos. Pueden variar en horas pico.",
    q3: "¿Cómo pago?", a3: "El pago se completa en nuestra página segura de pedidos en línea. Los impuestos se añaden al pagar.",
    q4: "¿Puedo pedir un nivel de picante o indicar una alergia?", a4: "Sí. Escríbalo en las instrucciones especiales al pedir, o llámenos. Indique cualquier alergia antes de pedir.",
    q5: "¿El horario cambia en días festivos?", a5: "A veces sí. Revise el horario de esta página o llame antes de visitarnos.",
    con_eyebrow: "Contáctenos", con_title: "¿Listo para pedir?", con_p: "Pida en línea para recoger o entregar, o llámenos directamente.",
    con_order: "Pedir en línea", con_call: "Llamar al (859) 266-0538",
    band_title: "¿Con hambre? Lo cocinamos al momento.", band_p: "Para recoger o entregar, directo del wok a su puerta.", band_btn: "Empezar mi pedido",
    cart_title: "Su pedido", cart_empty: "Su carrito está vacío. Agregue platos del menú.",
    cart_plus: "Los platos marcados (+) pueden tener un cargo adicional por arroz. El restaurante confirma el total final.",
    each: "{p} c/u", remove_one: "Quitar uno", add_one: "Agregar uno", add_label: "Agregar {n} al pedido",
    checkout: "Pagar", subtotal: "Subtotal", delivery_fee: "Cargo de entrega", est_total: "Total estimado (antes de impuestos)",
    how: "¿Cómo lo prefiere?", pickup_opt: "Recogida (unos 20 min)", delivery_opt: "Entrega (unos 45 min)",
    f_name: "Nombre", f_phone: "Teléfono", f_addr: "Dirección de entrega", f_when: "Cuándo", f_notes: "Instrucciones especiales (opcional)",
    when_asap: "Lo antes posible", when_30: "En 30 minutos", when_60: "En 1 hora",
    pay_note: "El pago se completa en la página segura de pedidos del restaurante. Esta página no recoge datos de tarjetas. Los impuestos se añaden al pagar.",
    continue_pay: "Continuar al pago", summary_ready: "Resumen del pedido listo", open_pay: "Abrir página de pedidos para pagar",
    copied: "Copiado al portapapeles. Abra la página de pedidos, pegue o vuelva a ingresar estos platos y pague allí.",
    copy_manual: "Copie el resumen de abajo y luego abra la página de pedidos para pagar.",
    err_name: "Por favor ingrese su nombre.", err_phone: "Ingrese un número de teléfono válido.", err_addr: "Ingrese una dirección de entrega.",
    err_min: "El pedido mínimo para entrega es {min}. Agregue {more} más o elija recogida.",
    f_hrs: "Mar–Jue y Dom 11:00–21:30 · Vie–Sáb 11:00–22:00 · Lun cerrado", rev_eyebrow: "Reseñas", rev_title: "Cuéntenos cómo le fue", rev_p: "Sus comentarios nos ayudan a mantener cada platillo en su mejor punto. Lea lo que dicen otros o comparta su experiencia.", rev_google: "Leer o escribir reseñas en Google", rev_yelp: "Déjenos una reseña en Yelp", rev_card1_t: "Reseñas en Google", rev_card1_p: "Lea lo que dicen nuestros clientes en Google Maps y comparta su experiencia.", rev_card2_t: "Reseñas en Yelp", rev_card2_p: "Lea opiniones y fotos de nuestros clientes en Yelp.", rev_card3_t: "Dígannos directamente", rev_card3_p: "¿Tiene comentarios o ideas? Llámenos al (859) 266-0538; queremos escucharle.", rev_go: "Ver más →", rev_go2: "Contáctenos →",
    zod_eyebrow: "Zodiaco chino", zod_title: "Año del Caballo", zod_p: "2026 es el Año del Caballo. El Año Nuevo Lunar 2027 da inicio al Año de la Cabra.",
    tip_eyebrow: "Propina", tip_title: "Agradezca a su equipo", tip_p: "Elija un porcentaje e ingrese el subtotal para ver el monto.", tip_bill: "Subtotal (antes de impuestos)", tip_rec: "Recomendado", tip_amount: "Propina", tip_total: "Total", tip_note: "Agregue su propina en nuestra página segura de pedidos al pagar.",
    tip_custom: "Otro",
    acc_eyebrow: "Su cuenta", acc_title: "Inicie sesión o cree una cuenta", acc_p: "Guarde sus datos para pedir más rápido.", acc_login_t: "¿Ya es cliente?", acc_login_p: "Inicie sesión para ver sus datos guardados.", acc_login_btn: "Iniciar sesión", acc_new_t: "¿Primera vez aquí?", acc_b1: "Guarde sus direcciones para pagar más rápido", acc_b2: "Vea sus pedidos anteriores", acc_b3: "Reciba ofertas y cupones exclusivos", acc_btn: "Crear cuenta",
    login_eyebrow: "Inicio de sesión", login_title: "Iniciar sesión", login_p: "Inicie sesión para guardar sus datos y ver pedidos anteriores.", login_note: "Iniciará sesión de forma segura en nuestra página de cuenta.", login_btn: "Iniciar sesión", login_forgot: "¿Olvidó su contraseña?",
    rights: "Todos los derechos reservados.", m_call: "Llamar al (859) 266-0538", m_order: "Pedir en línea",
  },
  fr: {
    nav_about: "À propos", nav_menu: "Menu", nav_hours: "Horaires et adresse", nav_contact: "Contact", f_hours: "Horaires",
    cart: "Panier", order_online: "Commander en ligne", kicker: "Lexington, Kentucky",
    hero_sub: "Cuisine chinoise traditionnelle, préparée à la commande dans notre cuisine ouverte. Styles Szechuan, Hunan, Mandarin et new-yorkais.",
    hero_order: "Commander à emporter ou en livraison", hero_menu: "Voir le menu",
    open_now: "Ouvert maintenant · jusqu'à {t}", closed_today: "Fermé aujourd'hui · ouverture mardi à 11 h", closed_now: "Fermé maintenant · ouverture à 11 h",
    t_930: "21 h 30", t_10: "22 h",
    about_eyebrow: "Notre histoire", about_title: "Des plats frais, préparés à la commande",
    about_p1: "Bienvenue chez Golden Wok, un restaurant chinois traditionnel à Lexington. Chaque plat est préparé à la commande dans notre cuisine ouverte et impeccable, avec des ingrédients des meilleures qualités et les plus frais.",
    about_p2: "Nous perpétuons les meilleures traditions culinaires ancestrales et proposons une alternative fraîche et savoureuse pour les gourmets d'aujourd'hui. Vous découvrirez toujours plus que vous n'espériez.",
    p1_t: "Préparé à la commande", p1_p: "Rien ne reste sous une lampe chauffante. Chaque assiette est préparée quand vous la commandez.",
    p2_t: "Cuisine ouverte", p2_p: "Propre, impeccable et transparente, du wok à votre table.",
    p3_t: "Quatre styles régionaux", p3_p: "Szechuan, Hunan, Mandarin et new-yorkais sous un même toit.",
    cu_eyebrow: "Ce que nous servons", cu_title: "Nos cuisines",
    cu_lead: "Du piquant audacieux du Szechuan aux sauces douces de la cuisine mandarine, il y en a pour tous les goûts.",
    cu1_t: "Szechuan", cu1_p: "Épices audacieuses et saveurs relevées au piment.",
    cu2_t: "Hunan", cu2_p: "Plats épicés et savoureux, avec une touche fumée.",
    cu3_t: "Mandarin", cu3_p: "Sauces délicates et cuisine classique équilibrée.",
    cu4_t: "Style new-yorkais", cu4_p: "Les favoris : rouleaux de printemps, lo mein et aigre-doux.",
    menu_eyebrow: "Menu", menu_title: "Notre menu",
    menu_lead: "Les prix sont ceux de notre menu en ligne. Les plats marqués (+) comprennent le riz à prix majoré. Le restaurant confirme le total final.",
    tab_all: "Tout", tab_starters: "Entrées et soupes", tab_rice: "Riz et nouilles", tab_entrees: "Plats principaux", tab_specialties: "Spécialités du chef", tab_combos: "Combinaisons",
    menu_foot: "À emporter : environ 20 minutes. Livraison : environ 45 minutes. Frais de livraison 3 $ dans un rayon de 4 milles, commande minimum 15 $.",
    sec_appetizers: "Entrées", sec_soups: "Soupes", sec_fried: "Riz frit", sec_chow: "Chow mein", sec_lo: "Lo mein", sec_mei: "Mei fun sauté", sec_egg: "Omelette foo young",
    sec_chicken: "Poulet", sec_pork: "Porc", sec_beef: "Bœuf", sec_seafood: "Fruits de mer", sec_chef: "Spécialités du chef", sec_combo: "Plats combinés",
    note_soups: "Servies avec des nouilles sur demande.", note_chow: "Servi avec des nouilles sèches et du riz blanc.", note_lo: "Nouilles molles.",
    note_rice: "Servi avec du riz blanc.", note_combo: "Servi avec un rouleau de printemps et du riz frit.",
    visit_eyebrow: "Visitez-nous", visit_title: "Horaires et adresse", hours_title: "Horaires",
    hours_fine: "Les horaires pour la commande à emporter et la livraison sont identiques. Ils peuvent changer les jours fériés.",
    loc_title: "Nous trouver", svc_dine: "Sur place", svc_pickup: "À emporter", svc_delivery: "Livraison (dans un rayon de 4 milles)", directions: "Itinéraire",
    closed: "Fermé", day_mon: "Lundi", day_tue: "Mardi", day_wed: "Mercredi", day_thu: "Jeudi", day_fri: "Vendredi", day_sat: "Samedi", day_sun: "Dimanche",
    find_eyebrow: "Nous trouver", find_title: "Notre adresse",
    deals_title: "Coupons et promotions", deals_p: "Consultez nos coupons en cours avant de commander et économisez sur votre prochaine commande.", deals_btn: "Voir les coupons",
    cat_eyebrow: "Groupes et événements", cat_title: "Vous nourrissez une foule ?",
    cat_p: "Dîner de famille, déjeuner de bureau ou fête ? Appelez-nous au (859) 266-0538 pour organiser les grosses commandes avant de venir.",
    gal_eyebrow: "Galerie", gal_title: "Un aperçu de l'intérieur", tile1: "Photo de plat", tile2: "Cuisine ouverte", tile3: "Salle à manger", tile4: "Notre équipe",
    gal_note: "Remplacez ces espaces réservés par de vraies photos de vos plats, de votre cuisine et de votre salle.",
    faq_eyebrow: "Questions", faq_title: "Questions fréquentes",
    q1: "Livrez-vous ?", a1: "Oui. La livraison est disponible dans un rayon de 4 milles, avec des frais de 3 $ et une commande minimum de 15 $. Le retrait à emporter est aussi possible.",
    q2: "Combien de temps cela prend-il ?", a2: "Le retrait prend environ 20 minutes et la livraison environ 45 minutes. Les délais peuvent varier aux heures de pointe.",
    q3: "Comment payer ?", a3: "Le paiement se fait sur notre page de commande en ligne sécurisée. Les taxes sont ajoutées au paiement.",
    q4: "Puis-je demander un niveau d'épice ou signaler une allergie ?", a4: "Oui. Indiquez-le dans les instructions spéciales lors de la commande, ou appelez-nous. Signalez toute allergie avant de commander.",
    q5: "Vos horaires changent-ils les jours fériés ?", a5: "Parfois. Consultez les horaires sur cette page ou appelez avant de venir.",
    con_eyebrow: "Contactez-nous", con_title: "Prêt à commander ?", con_p: "Commandez en ligne pour emporter ou pour la livraison, ou appelez-nous directement.",
    con_order: "Commander en ligne", con_call: "Appeler le (859) 266-0538",
    band_title: "Vous avez faim ? Nous cuisinons frais.", band_p: "À emporter ou en livraison, directement du wok à votre porte.", band_btn: "Commencer ma commande",
    cart_title: "Votre commande", cart_empty: "Votre panier est vide. Ajoutez des plats depuis le menu.",
    cart_plus: "Les plats marqués (+) peuvent avoir un supplément pour le riz. Le restaurant confirme le total final.",
    each: "{p} chacun", remove_one: "Retirer un", add_one: "Ajouter un", add_label: "Ajouter {n} à la commande",
    checkout: "Paiement", subtotal: "Sous-total", delivery_fee: "Frais de livraison", est_total: "Total estimé (avant taxes)",
    how: "Comment le souhaitez-vous ?", pickup_opt: "À emporter (environ 20 min)", delivery_opt: "Livraison (environ 45 min)",
    f_name: "Nom", f_phone: "Téléphone", f_addr: "Adresse de livraison", f_when: "Quand", f_notes: "Instructions spéciales (facultatif)",
    when_asap: "Dès que possible", when_30: "Dans 30 minutes", when_60: "Dans 1 heure",
    pay_note: "Le paiement se fait sur la page de commande sécurisée du restaurant. Cette page ne recueille pas de données de carte. Les taxes sont ajoutées au paiement.",
    continue_pay: "Continuer vers le paiement", summary_ready: "Résumé de la commande prêt", open_pay: "Ouvrir la page de commande pour payer",
    copied: "Copié dans le presse-papiers. Ouvrez la page de commande, collez ou ressaisissez ces plats, puis payez là-bas.",
    copy_manual: "Copiez le résumé ci-dessous, puis ouvrez la page de commande pour payer.",
    err_name: "Veuillez saisir votre nom.", err_phone: "Veuillez saisir un numéro de téléphone valide.", err_addr: "Veuillez saisir une adresse de livraison.",
    err_min: "Le minimum pour la livraison est {min}. Ajoutez {more} de plus, ou choisissez le retrait.",
    f_hrs: "Mar–Jeu et Dim 11 h–21 h 30 · Ven–Sam 11 h–22 h · Fermé lun", rev_eyebrow: "Avis", rev_title: "Dites-nous comment nous avons fait", rev_p: "Vos commentaires nous aident à garder chaque plat à son meilleur. Lisez ce que disent les autres ou partagez votre expérience.", rev_google: "Lire ou écrire des avis sur Google", rev_yelp: "Donnez-nous un avis sur Yelp", rev_card1_t: "Avis Google", rev_card1_p: "Lisez ce que disent nos clients sur Google Maps et partagez votre expérience.", rev_card2_t: "Avis Yelp", rev_card2_p: "Lisez les avis et parcourez les photos de nos clients sur Yelp.", rev_card3_t: "Dites-le-nous directement", rev_card3_p: "Une remarque ou une idée ? Appelez-nous au (859) 266-0538, nous vous écoutons.", rev_go: "En savoir plus →", rev_go2: "Contactez-nous →",
    zod_eyebrow: "Zodiaque chinois", zod_title: "Année du Cheval", zod_p: "2026 est l'Année du Cheval. Le Nouvel An lunaire 2027 ouvre l'Année de la Chèvre.",
    tip_eyebrow: "Pourboire", tip_title: "Remerciez votre équipe", tip_p: "Choisissez un pourcentage et saisissez le sous-total pour voir le montant.", tip_bill: "Sous-total (avant taxes)", tip_rec: "Recommandé", tip_amount: "Pourboire", tip_total: "Total", tip_note: "Ajoutez votre pourboire sur notre page de commande sécurisée lors du paiement.",
    tip_custom: "Autre",
    acc_eyebrow: "Votre compte", acc_title: "Connectez-vous ou créez un compte", acc_p: "Enregistrez vos informations pour commander plus vite.", acc_login_t: "Déjà client ?", acc_login_p: "Connectez-vous pour voir vos informations enregistrées.", acc_login_btn: "Se connecter", acc_new_t: "Première visite ?", acc_b1: "Enregistrez vos adresses pour payer plus vite", acc_b2: "Consultez vos commandes passées", acc_b3: "Recevez des offres et coupons exclusifs", acc_btn: "Créer un compte",
    login_eyebrow: "Connexion membre", login_title: "Connexion", login_p: "Connectez-vous pour enregistrer vos informations et voir vos commandes passées.", login_note: "Vous vous connecterez de façon sécurisée sur notre page de compte.", login_btn: "Se connecter", login_forgot: "Mot de passe oublié ?",
    rights: "Tous droits réservés.", m_call: "Appeler le (859) 266-0538", m_order: "Commander en ligne",
  }
};

const NAME_FR = {
  "Vegetable Egg Roll (each)": "Rouleau de printemps végétarien (l'unité)",
  "Pork Egg Roll (each)": "Rouleau de printemps au porc (l'unité)",
  "Crispy Spring Roll (2)": "Rouleau de printemps croustillant (2)",
  "Barbecue Spare Ribs": "Travers de porc barbecue",
  "Fried Wonton (10)": "Wontons frits (10)",
  "Fried Dumplings (8)": "Raviolis frits (8)",
  "Steamed Dumplings (8)": "Raviolis vapeur (8)",
  "Sweet Donuts (10)": "Beignets sucrés (10)",
  "Satay Beef (2)": "Brochettes de bœuf satay (2)",
  "Shrimp Toast (4)": "Toast aux crevettes (4)",
  "Boneless Spareribs": "Travers de porc désossés",
  "Chicken Wings (8)": "Ailes de poulet (8)",
  "PuPu Platter (for two)": "Plateau PuPu (pour deux)",
  "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki.": "Rouleau de printemps, travers de porc, aile de poulet, crevettes aigre-douces, toast aux crevettes, bœuf teriyaki.",
  "Crab Rangoon (8)": "Rangoon au crabe (8)",
  "Chicken on a Stick (3)": "Brochettes de poulet (3)",
  "Wonton Soup": "Soupe wonton",
  "Egg Drop Soup": "Soupe aux œufs",
  "Wonton Egg Drop Soup": "Soupe wonton aux œufs",
  "Chicken Noodle Soup": "Soupe de nouilles au poulet",
  "Chicken Rice Soup": "Soupe de riz au poulet",
  "Seafood Soup": "Soupe aux fruits de mer",
  "Hot & Sour Soup": "Soupe piquante aigre",
  "House Special Soup": "Soupe spéciale de la maison",
  "Vegetable & Tofu Soup": "Soupe de légumes et tofu",
  "Plain Fried Rice": "Riz frit nature",
  "Vegetable Fried Rice": "Riz frit aux légumes",
  "Chicken Fried Rice": "Riz frit au poulet",
  "Roast Pork Fried Rice": "Riz frit au porc rôti",
  "Beef Fried Rice": "Riz frit au bœuf",
  "Fresh Shrimp Fried Rice": "Riz frit aux crevettes fraîches",
  "House Special Fried Rice": "Riz frit spécial de la maison",
  "Chicken Chow Mein": "Chow mein au poulet",
  "Roast Pork Chow Mein": "Chow mein au porc rôti",
  "Vegetable Chow Mein (no meat)": "Chow mein aux légumes (sans viande)",
  "Shrimp Chow Mein": "Chow mein aux crevettes",
  "Beef Chow Mein": "Chow mein au bœuf",
  "House Chow Mein": "Chow mein spécial de la maison",
  "Vegetable Lo Mein": "Lo mein aux légumes",
  "Chicken Lo Mein": "Lo mein au poulet",
  "Roast Pork Lo Mein": "Lo mein au porc rôti",
  "Shrimp Lo Mein": "Lo mein aux crevettes",
  "Beef Lo Mein": "Lo mein au bœuf",
  "House Lo Mein": "Lo mein spécial de la maison",
  "Chicken Mei Fun": "Mei fun au poulet",
  "Pork Mei Fun": "Mei fun au porc",
  "Shrimp Mei Fun": "Mei fun aux crevettes",
  "Beef Mei Fun": "Mei fun au bœuf",
  "Singapore Style Mei Fun": "Mei fun style Singapour",
  "Vegetable Egg Foo Young": "Omelette foo young aux légumes",
  "Chicken Egg Foo Young": "Omelette foo young au poulet",
  "Roast Pork Egg Foo Young": "Omelette foo young au porc rôti",
  "Shrimp Egg Foo Young": "Omelette foo young aux crevettes",
  "Beef Egg Foo Young": "Omelette foo young au bœuf",
  "House Egg Foo Young": "Omelette foo young spéciale",
  "Curry Chicken": "Poulet au curry",
  "Moo Goo Gai Pan": "Poulet aux champignons (moo goo gai pan)",
  "Chicken with Broccoli": "Poulet au brocoli",
  "Chicken with Snow Peas": "Poulet aux pois mange-tout",
  "Chicken with Almonds": "Poulet aux amandes",
  "Chicken with Cashew Nuts": "Poulet aux noix de cajou",
  "Chicken with Mixed Vegetables": "Poulet aux légumes mélangés",
  "Sweet & Sour Chicken": "Poulet aigre-doux",
  "Moo Shu Chicken": "Poulet moo shu",
  "Honey Chicken": "Poulet au miel",
  "Roast Pork with Chinese Vegetables": "Porc rôti aux légumes chinois",
  "Roast Pork with Mushrooms": "Porc rôti aux champignons",
  "Roast Pork with Snow Peas": "Porc rôti aux pois mange-tout",
  "Roast Pork with Broccoli": "Porc rôti au brocoli",
  "Roast Pork with Mixed Vegetables": "Porc rôti aux légumes mélangés",
  "Sweet & Sour Pork": "Porc aigre-doux",
  "Moo Shu Pork": "Porc moo shu",
  "Pepper Steak with Onion": "Steak au poivre et oignon",
  "Beef with Chinese Vegetables": "Bœuf aux légumes chinois",
  "Beef with Oyster Sauce": "Bœuf à la sauce d'huître",
  "Beef with Mushrooms": "Bœuf aux champignons",
  "Beef with Curry Sauce": "Bœuf au curry",
  "Beef with Broccoli": "Bœuf au brocoli",
  "Beef with Snow Peas": "Bœuf aux pois mange-tout",
  "Beef with Mixed Vegetables": "Bœuf aux légumes mélangés",
  "Shrimp with Lobster Sauce": "Crevettes sauce homard",
  "Shrimp with Chinese Vegetables": "Crevettes aux légumes chinois",
  "Shrimp with Broccoli": "Crevettes au brocoli",
  "Shrimp with Curry Sauce": "Crevettes au curry",
  "Shrimp with Black Bean Sauce": "Crevettes sauce aux haricots noirs",
  "Shrimp with Almonds": "Crevettes aux amandes",
  "Shrimp with Snow Peas": "Crevettes aux pois mange-tout",
  "Shrimp with Cashew Nuts": "Crevettes aux noix de cajou",
  "Shrimp with Mixed Vegetables": "Crevettes aux légumes mélangés",
  "Scallop with Broccoli": "Pétoncles au brocoli",
  "Scallop with Mixed Vegetables": "Pétoncles aux légumes mélangés",
  "Sweet & Sour Shrimp": "Crevettes aigre-douces",
  "General Tso's Chicken": "Poulet général Tso",
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli.": "Morceaux de poulet croustillants et dorés, nappés d'une sauce légèrement épicée, avec du brocoli.",
  "Orange Flavored Chicken": "Poulet à l'orange",
  "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli": "Morceaux de poulet croustillants, sautés délicatement, relevés d'écorces d'orange importées et de brocoli.",
  "Sesame Chicken": "Poulet au sésame",
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame.": "Poulet croustillant et doré, nappé d'une sauce légèrement épicée, avec brocoli et sésame.",
  "Happy Family": "Famille heureuse",
  "Scallop, beef, chicken, roast pork, shrimp and veg.": "Pétoncles, bœuf, poulet, porc rôti, crevettes et légumes.",
  "Seafood Delight": "Délice de la mer",
  "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce": "Une combinaison spéciale de crevettes, pétoncles et chair de crabe, sautée avec des légumes du jardin dans une sauce blanche.",
  "Shrimp with Garlic Sauce": "Crevettes à l'ail",
  "Scallops with Garlic Sauce": "Pétoncles à l'ail",
  "Kung Po Shrimp": "Crevettes Kung Po",
  "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce": "Crevettes sautées aux arachides, poivrons verts, carottes, maïs miniature et céleri, dans une sauce épicée.",
  "Kung Po Chicken": "Poulet Kung Po",
  "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce": "Poulet aux arachides, poivrons verts, carottes, maïs miniature et céleri, dans une sauce épicée.",
  "Chicken with Garlic Sauce": "Poulet à l'ail",
  "Shredded Beef with Garlic Sauce": "Bœuf émincé à l'ail",
  "Da Chian Chicken": "Poulet Da Chian",
  "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce": "Poulet croustillant avec céleri, poivron vert, brocoli, oignon et maïs miniature, sauté au piment dans une sauce brune.",
  "Chow Shan Pan (Shrimp & Chicken)": "Chow Shan Pan (crevettes et poulet)",
  "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce.": "Crevettes fraîches et poulet tranché sautés avec des légumes du jardin dans une sauce brune épicée.",
  "Mongolian Beef": "Bœuf mongol",
  "Shredded Pork with Garlic Sauce": "Porc émincé à l'ail",
  "Bean Curd Szechuan Style": "Tofu style Szechuan",
  "Broccoli Spears with Garlic Sauce": "Brocoli à l'ail",
  "Buddha's Supreme (No Meat)": "Suprême de Bouddha (sans viande)",
  "Fresh Mixed Veg.": "Légumes frais mélangés",
  "Hunan Chicken": "Poulet Hunan",
  "Chicken Szechuan Style": "Poulet style Szechuan",
  "Beef & Scallop with Mixed Veg.": "Bœuf et pétoncles aux légumes mélangés",
  "Hunan Beef": "Bœuf Hunan",
  "Bourbon Chicken": "Poulet au bourbon",
  "Black Pepper Chicken": "Poulet au poivre noir",
  "Hunan Combination": "Combinaison Hunan",
  "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce.": "Filet de bœuf tranché, poulet et grosses crevettes, sautés avec des légumes du jardin dans une sauce épicée style Hunan.",
  "Seafood with Garlic Sauce": "Fruits de mer à l'ail",
  "Dragon & Phoenix": "Dragon et phénix",
  "Mongolian Delight": "Délice mongol",
  "Orange Flavored Shrimp": "Crevettes à l'orange",
  "Scallop w. Broccoli": "Pétoncles au brocoli",
  "Spare Ribs": "Travers de porc",
  "Pepper Steak": "Steak au poivre",
  "Boneless Spare Ribs": "Travers de porc désossés",
  "House Special Lo Mein": "Lo mein spécial de la maison",
  "Chow Mein": "Chow mein",
  "Boiled Rice": "Riz blanc",
  "Fortune Cookies (3)": "Biscuits chinois (3)",
  "Soda (Can)": "Soda (canette)",
  "Crispy Noodle (Bag)": "Nouilles croustillantes (sachet)",
  "Soda (2L)": "Soda (2 L)",
  "Yum Yum Sauce": "Sauce Yum Yum",
  "Fried Wonton": "Wontons frits"
};

// Menu item names: English -> [Chinese, Spanish]
const NAME = {
  "Vegetable Egg Roll (each)": ["素春卷（每个）", "Rollito vegetal (c/u)"],
  "Pork Egg Roll (each)": ["猪肉春卷（每个）", "Rollito de cerdo (c/u)"],
  "Crispy Spring Roll (2)": ["炸春卷（2个）", "Rollito crujiente (2)"],
  "Barbecue Spare Ribs": ["叉烧排骨", "Costillas barbacoa"],
  "Fried Wonton (10)": ["炸云吞（10个）", "Wontones fritos (10)"],
  "Fried Dumplings (8)": ["煎饺（8个）", "Dumplings fritos (8)"],
  "Steamed Dumplings (8)": ["蒸饺（8个）", "Dumplings al vapor (8)"],
  "Sweet Donuts (10)": ["炸糕（10个）", "Donas dulces (10)"],
  "Satay Beef (2)": ["沙爹牛肉（2串）", "Brochetas de res satay (2)"],
  "Shrimp Toast (4)": ["虾多士（4块）", "Tostadas de camarón (4)"],
  "Boneless Spareribs": ["无骨排", "Costillas sin hueso"],
  "Chicken Wings (8)": ["鸡翅（8个）", "Alitas de pollo (8)"],
  "PuPu Platter (for two)": ["拼盘（两人份）", "Plato PuPu (para dos)"],
  "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki.": ["春卷、排骨、鸡翅、糖醋虾、虾多士、照烧牛肉。", "Rollito de primavera, costillas, alita de pollo, camarón agridulce, tostada de camarón, res teriyaki."],
  "Crab Rangoon (8)": ["蟹角（8个）", "Rangoon de cangrejo (8)"],
  "Chicken on a Stick (3)": ["鸡肉串（3串）", "Pollo en brocheta (3)"],
  "Wonton Soup": ["云吞汤", "Sopa de wonton"],
  "Egg Drop Soup": ["蛋花汤", "Sopa de huevo"],
  "Wonton Egg Drop Soup": ["云吞蛋花汤", "Sopa de wonton y huevo"],
  "Chicken Noodle Soup": ["鸡丝面汤", "Sopa de pollo con fideos"],
  "Chicken Rice Soup": ["鸡肉汤饭", "Sopa de pollo con arroz"],
  "Seafood Soup": ["海鲜汤", "Sopa de mariscos"],
  "Hot & Sour Soup": ["酸辣汤", "Sopa agripicante"],
  "House Special Soup": ["招牌汤", "Sopa especial de la casa"],
  "Vegetable & Tofu Soup": ["素菜豆腐汤", "Sopa de vegetales y tofu"],
  "Plain Fried Rice": ["白炒饭", "Arroz frito simple"],
  "Vegetable Fried Rice": ["素炒饭", "Arroz frito vegetal"],
  "Chicken Fried Rice": ["鸡炒饭", "Arroz frito de pollo"],
  "Roast Pork Fried Rice": ["叉烧炒饭", "Arroz frito con cerdo asado"],
  "Beef Fried Rice": ["牛肉炒饭", "Arroz frito de res"],
  "Fresh Shrimp Fried Rice": ["虾仁炒饭", "Arroz frito de camarón"],
  "House Special Fried Rice": ["招牌炒饭", "Arroz frito especial"],
  "Chicken Chow Mein": ["鸡肉炒面", "Chow mein de pollo"],
  "Roast Pork Chow Mein": ["叉烧炒面", "Chow mein de cerdo asado"],
  "Vegetable Chow Mein (no meat)": ["素炒面（无肉）", "Chow mein vegetal (sin carne)"],
  "Shrimp Chow Mein": ["虾仁炒面", "Chow mein de camarón"],
  "Beef Chow Mein": ["牛肉炒面", "Chow mein de res"],
  "House Chow Mein": ["招牌炒面", "Chow mein especial"],
  "Vegetable Lo Mein": ["素捞面", "Lo mein vegetal"],
  "Chicken Lo Mein": ["鸡捞面", "Lo mein de pollo"],
  "Roast Pork Lo Mein": ["叉烧捞面", "Lo mein de cerdo asado"],
  "Shrimp Lo Mein": ["虾仁捞面", "Lo mein de camarón"],
  "Beef Lo Mein": ["牛肉捞面", "Lo mein de res"],
  "House Lo Mein": ["招牌捞面", "Lo mein especial"],
  "Chicken Mei Fun": ["鸡肉炒米粉", "Mei fun de pollo"],
  "Pork Mei Fun": ["猪肉炒米粉", "Mei fun de cerdo"],
  "Shrimp Mei Fun": ["虾仁炒米粉", "Mei fun de camarón"],
  "Beef Mei Fun": ["牛肉炒米粉", "Mei fun de res"],
  "Singapore Style Mei Fun": ["新加坡炒米粉", "Mei fun estilo Singapur"],
  "Vegetable Egg Foo Young": ["素芙蓉蛋", "Egg foo young vegetal"],
  "Chicken Egg Foo Young": ["鸡芙蓉蛋", "Egg foo young de pollo"],
  "Roast Pork Egg Foo Young": ["叉烧芙蓉蛋", "Egg foo young de cerdo asado"],
  "Shrimp Egg Foo Young": ["虾仁芙蓉蛋", "Egg foo young de camarón"],
  "Beef Egg Foo Young": ["牛肉芙蓉蛋", "Egg foo young de res"],
  "House Egg Foo Young": ["招牌芙蓉蛋", "Egg foo young especial"],
  "Curry Chicken": ["咖喱鸡", "Pollo al curry"],
  "Moo Goo Gai Pan": ["蘑菇鸡片", "Pollo con champiñones (moo goo gai pan)"],
  "Chicken with Broccoli": ["西兰花炒鸡", "Pollo con brócoli"],
  "Chicken with Snow Peas": ["荷兰豆炒鸡", "Pollo con chícharos chinos"],
  "Chicken with Almonds": ["杏仁鸡", "Pollo con almendras"],
  "Chicken with Cashew Nuts": ["腰果鸡", "Pollo con nueces de la India"],
  "Chicken with Mixed Vegetables": ["什锦蔬菜炒鸡", "Pollo con verduras mixtas"],
  "Sweet & Sour Chicken": ["糖醋鸡", "Pollo agridulce"],
  "Moo Shu Chicken": ["木须鸡", "Pollo moo shu"],
  "Honey Chicken": ["蜂蜜鸡", "Pollo con miel"],
  "Roast Pork with Chinese Vegetables": ["叉烧炒青菜", "Cerdo asado con verduras chinas"],
  "Roast Pork with Mushrooms": ["叉烧炒蘑菇", "Cerdo asado con champiñones"],
  "Roast Pork with Snow Peas": ["叉烧炒荷兰豆", "Cerdo asado con chícharos chinos"],
  "Roast Pork with Broccoli": ["叉烧炒西兰花", "Cerdo asado con brócoli"],
  "Roast Pork with Mixed Vegetables": ["叉烧炒什锦菜", "Cerdo asado con verduras mixtas"],
  "Sweet & Sour Pork": ["糖醋肉", "Cerdo agridulce"],
  "Moo Shu Pork": ["木须肉", "Cerdo moo shu"],
  "Pepper Steak with Onion": ["黑椒洋葱牛柳", "Bistec de pimienta con cebolla"],
  "Beef with Chinese Vegetables": ["牛肉炒青菜", "Res con verduras chinas"],
  "Beef with Oyster Sauce": ["蚝油牛肉", "Res en salsa de ostión"],
  "Beef with Mushrooms": ["蘑菇牛肉", "Res con champiñones"],
  "Beef with Curry Sauce": ["咖喱牛肉", "Res al curry"],
  "Beef with Broccoli": ["西兰花牛肉", "Res con brócoli"],
  "Beef with Snow Peas": ["荷兰豆牛肉", "Res con chícharos chinos"],
  "Beef with Mixed Vegetables": ["什锦蔬菜牛肉", "Res con verduras mixtas"],
  "Shrimp with Lobster Sauce": ["龙虾酱虾仁", "Camarón en salsa de langosta"],
  "Shrimp with Chinese Vegetables": ["青菜炒虾仁", "Camarón con verduras chinas"],
  "Shrimp with Broccoli": ["西兰花炒虾仁", "Camarón con brócoli"],
  "Shrimp with Curry Sauce": ["咖喱虾", "Camarón al curry"],
  "Shrimp with Black Bean Sauce": ["豆豉虾仁", "Camarón en salsa de frijol negro"],
  "Shrimp with Almonds": ["杏仁虾仁", "Camarón con almendras"],
  "Shrimp with Snow Peas": ["荷兰豆炒虾仁", "Camarón con chícharos chinos"],
  "Shrimp with Cashew Nuts": ["腰果虾仁", "Camarón con nueces de la India"],
  "Shrimp with Mixed Vegetables": ["什锦炒虾仁", "Camarón con verduras mixtas"],
  "Scallop with Broccoli": ["西兰花炒扇贝", "Callo de hacha con brócoli"],
  "Scallop with Mixed Vegetables": ["什锦炒扇贝", "Callo de hacha con verduras mixtas"],
  "Sweet & Sour Shrimp": ["糖醋虾", "Camarón agridulce"],
  "General Tso's Chicken": ["左宗棠鸡", "Pollo General Tso"],
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli.": ["外酥内嫩的鸡块，配以微辣调味酱汁和西兰花。", "Trozos de pollo crujientes en salsa ligeramente sazonada, con brócoli."],
  "Orange Flavored Chicken": ["陈皮鸡", "Pollo con sabor a naranja"],
  "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli": ["外酥鸡块，精心炒制，配进口陈皮和西兰花。", "Trozos de pollo crujientes salteados con cáscara de naranja importada y brócoli."],
  "Sesame Chicken": ["芝麻鸡", "Pollo de sésamo"],
  "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame.": ["外酥鸡块，配以微辣酱汁、西兰花和芝麻。", "Pollo crujiente en salsa ligeramente sazonada, con brócoli y sésamo."],
  "Happy Family": ["全家福", "Familia feliz"],
  "Scallop, beef, chicken, roast pork, shrimp and veg.": ["扇贝、牛肉、鸡肉、叉烧、虾仁和蔬菜。", "Callo, res, pollo, cerdo asado, camarón y verduras."],
  "Seafood Delight": ["海鲜美味", "Delicia de mariscos"],
  "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce": ["虾仁、扇贝与蟹肉的特别组合，配时蔬和白酱炒制。", "Combinación especial de camarón, callo y cangrejo, salteados con verduras y salsa blanca."],
  "Shrimp with Garlic Sauce": ["蒜香虾", "Camarón con salsa de ajo"],
  "Scallops with Garlic Sauce": ["蒜香扇贝", "Callos con salsa de ajo"],
  "Kung Po Shrimp": ["宫保虾仁", "Camarón Kung Po"],
  "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce": ["虾仁配花生、青椒、胡萝卜、玉米笋和芹菜，辣味酱炒。", "Camarón con cacahuates, pimientos verdes, zanahoria, maíz tierno y apio, con salsa picante."],
  "Kung Po Chicken": ["宫保鸡丁", "Pollo Kung Po"],
  "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce": ["鸡丁配花生、青椒、胡萝卜、玉米笋和芹菜，辣味酱汁。", "Pollo con cacahuates, pimientos verdes, zanahoria, maíz tierno y apio, con salsa picante."],
  "Chicken with Garlic Sauce": ["蒜香鸡", "Pollo con salsa de ajo"],
  "Shredded Beef with Garlic Sauce": ["蒜香牛肉丝", "Res desmenuzada con salsa de ajo"],
  "Da Chian Chicken": ["大煎鸡", "Pollo Da Chian"],
  "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce": ["外酥鸡块配芹菜、青椒、西兰花、洋葱和玉米笋，以辣椒褐色酱汁炒制。", "Pollo crujiente con apio, pimiento verde, brócoli, cebolla y maíz tierno, con chile en salsa café."],
  "Chow Shan Pan (Shrimp & Chicken)": ["炒三鲜（虾仁与鸡肉）", "Chow Shan Pan (camarón y pollo)"],
  "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce.": ["鲜虾与鸡片配时蔬，以香辣褐色酱汁炒制。", "Camarón fresco y pollo en tiras con verduras, en salsa café picante."],
  "Mongolian Beef": ["蒙古牛肉", "Res mongola"],
  "Shredded Pork with Garlic Sauce": ["蒜香肉丝", "Cerdo desmenuzado con salsa de ajo"],
  "Bean Curd Szechuan Style": ["四川豆腐", "Tofu estilo Szechuan"],
  "Broccoli Spears with Garlic Sauce": ["蒜香西兰花", "Brócoli con salsa de ajo"],
  "Buddha's Supreme (No Meat)": ["罗汉大餐（无肉）", "Suprema de Buda (sin carne)"],
  "Fresh Mixed Veg.": ["时令什锦菜", "Verduras mixtas frescas"],
  "Hunan Chicken": ["湖南鸡", "Pollo estilo Hunan"],
  "Chicken Szechuan Style": ["四川鸡", "Pollo estilo Szechuan"],
  "Beef & Scallop with Mixed Veg.": ["牛肉扇贝什锦菜", "Res y callo con verduras mixtas"],
  "Hunan Beef": ["湖南牛肉", "Res estilo Hunan"],
  "Bourbon Chicken": ["波本鸡", "Pollo bourbon"],
  "Black Pepper Chicken": ["黑椒鸡", "Pollo con pimienta negra"],
  "Hunan Combination": ["湖南综合", "Combinación Hunan"],
  "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce.": ["牛柳片、鸡肉与大虾，配时蔬，以湖南辣味酱炒制。", "Res en tiras, pollo y camarones jumbo, salteados con verduras en salsa picante estilo Hunan."],
  "Seafood with Garlic Sauce": ["蒜香海鲜", "Mariscos con salsa de ajo"],
  "Dragon & Phoenix": ["龙凤呈祥", "Dragón y fénix"],
  "Mongolian Delight": ["蒙古美味", "Delicia mongola"],
  "Orange Flavored Shrimp": ["陈皮虾", "Camarón con sabor a naranja"],
  "Scallop w. Broccoli": ["西兰花炒扇贝", "Callo de hacha con brócoli"],
  "Spare Ribs": ["排骨", "Costillas"],
  "Pepper Steak": ["黑椒牛柳", "Bistec de pimienta"],
  "Boneless Spare Ribs": ["无骨排骨", "Costillas sin hueso"],
  "House Special Lo Mein": ["招牌捞面", "Lo mein especial"],
  "Chow Mein": ["炒面", "Chow mein"],
  "Boiled Rice": ["白饭", "Arroz blanco"],
  "Fortune Cookies (3)": ["幸运饼干（3个）", "Galletas de la fortuna (3)"],
  "Soda (Can)": ["汽水（罐装）", "Refresco (lata)"],
  "Crispy Noodle (Bag)": ["炸面条（袋）", "Fideos crujientes (bolsa)"],
  "Soda (2L)": ["汽水（2升）", "Refresco (2 L)"],
  "Yum Yum Sauce": ["Yum Yum 酱", "Salsa Yum Yum"],
  "Fried Wonton": ["炸云吞", "Wontones fritos"],
};

// Menu data (English names and prices as on the restaurant's menu)
const MENU = {
  starters: [
    { title: "sec_appetizers", items: [
      ["Vegetable Egg Roll (each)", "1.50"], ["Pork Egg Roll (each)", "1.75"], ["Crispy Spring Roll (2)", "4.55"],
      ["Barbecue Spare Ribs", "8.75+"], ["Fried Wonton (10)", "5.30"], ["Fried Dumplings (8)", "7.95"],
      ["Steamed Dumplings (8)", "7.95"], ["Sweet Donuts (10)", "5.95"], ["Satay Beef (2)", "5.05"],
      ["Shrimp Toast (4)", "5.25"], ["Boneless Spareribs", "10.55"], ["Chicken Wings (8)", "8.95"],
      ["PuPu Platter (for two)", "14.55", "Spring roll, spare ribs, chicken wing, sweet & sour shrimp, shrimp toast, beef teriyaki."],
      ["Crab Rangoon (8)", "6.75"], ["Chicken on a Stick (3)", "5.95"]
    ]},
    { title: "sec_soups", note: "note_soups", items: [
      ["Wonton Soup", "3.85+"], ["Egg Drop Soup", "3.65+"], ["Wonton Egg Drop Soup", "3.85+"],
      ["Chicken Noodle Soup", "3.65+"], ["Chicken Rice Soup", "3.65+"], ["Seafood Soup", "8.75"],
      ["Hot & Sour Soup", "4.15+"], ["House Special Soup", "7.15"], ["Vegetable & Tofu Soup", "6.75"]
    ]}
  ],
  rice: [
    { title: "sec_fried", items: [
      ["Plain Fried Rice", "5.75+"], ["Vegetable Fried Rice", "7.15+"], ["Chicken Fried Rice", "7.15+"],
      ["Roast Pork Fried Rice", "7.15+"], ["Beef Fried Rice", "7.65+"], ["Fresh Shrimp Fried Rice", "7.65+"],
      ["House Special Fried Rice", "7.65+"]
    ]},
    { title: "sec_chow", note: "note_chow", items: [
      ["Chicken Chow Mein", "9.85"], ["Roast Pork Chow Mein", "9.85"], ["Vegetable Chow Mein (no meat)", "9.85"],
      ["Shrimp Chow Mein", "10.35"], ["Beef Chow Mein", "10.35"], ["House Chow Mein", "10.35"]
    ]},
    { title: "sec_lo", note: "note_lo", items: [
      ["Vegetable Lo Mein", "10.05"], ["Chicken Lo Mein", "10.05"], ["Roast Pork Lo Mein", "10.05"],
      ["Shrimp Lo Mein", "10.55"], ["Beef Lo Mein", "10.55"], ["House Lo Mein", "10.55"]
    ]},
    { title: "sec_mei", items: [
      ["Chicken Mei Fun", "10.35"], ["Pork Mei Fun", "10.35"], ["Shrimp Mei Fun", "10.65"],
      ["Beef Mei Fun", "10.65"], ["Singapore Style Mei Fun", "11.05"]
    ]},
    { title: "sec_egg", note: "note_rice", items: [
      ["Vegetable Egg Foo Young", "11.85"], ["Chicken Egg Foo Young", "11.85"], ["Roast Pork Egg Foo Young", "11.85"],
      ["Shrimp Egg Foo Young", "12.25"], ["Beef Egg Foo Young", "12.25"], ["House Egg Foo Young", "12.25"]
    ]}
  ],
  entrees: [
    { title: "sec_chicken", note: "note_rice", items: [
      ["Curry Chicken", "7.75+"], ["Moo Goo Gai Pan", "7.75+"], ["Chicken with Broccoli", "7.75+"],
      ["Chicken with Snow Peas", "7.75+"], ["Chicken with Almonds", "7.75+"], ["Chicken with Cashew Nuts", "7.75+"],
      ["Chicken with Mixed Vegetables", "7.75+"], ["Sweet & Sour Chicken", "7.85+"], ["Moo Shu Chicken", "11.35"], ["Honey Chicken", "11.35"]
    ]},
    { title: "sec_pork", note: "note_rice", items: [
      ["Roast Pork with Chinese Vegetables", "7.55+"], ["Roast Pork with Mushrooms", "7.55+"], ["Roast Pork with Snow Peas", "7.55+"],
      ["Roast Pork with Broccoli", "7.55+"], ["Roast Pork with Mixed Vegetables", "7.55+"], ["Sweet & Sour Pork", "7.85+"], ["Moo Shu Pork", "11.35"]
    ]},
    { title: "sec_beef", note: "note_rice", items: [
      ["Pepper Steak with Onion", "8.55+"], ["Beef with Chinese Vegetables", "8.55+"], ["Beef with Oyster Sauce", "8.55+"],
      ["Beef with Mushrooms", "8.55+"], ["Beef with Curry Sauce", "8.55+"], ["Beef with Broccoli", "8.55+"],
      ["Beef with Snow Peas", "8.55+"], ["Beef with Mixed Vegetables", "8.55+"]
    ]},
    { title: "sec_seafood", note: "note_rice", items: [
      ["Shrimp with Lobster Sauce", "9.15+"], ["Shrimp with Chinese Vegetables", "9.15+"], ["Shrimp with Broccoli", "9.15+"],
      ["Shrimp with Curry Sauce", "9.15+"], ["Shrimp with Black Bean Sauce", "9.15+"], ["Shrimp with Almonds", "9.15+"],
      ["Shrimp with Snow Peas", "9.15+"], ["Shrimp with Cashew Nuts", "9.15+"], ["Shrimp with Mixed Vegetables", "9.15+"],
      ["Scallop with Broccoli", "9.15+"], ["Scallop with Mixed Vegetables", "9.15+"], ["Sweet & Sour Shrimp", "9.15+"]
    ]}
  ],
  specialties: [
    { title: "sec_chef", note: "note_rice", items: [
      ["General Tso's Chicken", "12.85", "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli."],
      ["Orange Flavored Chicken", "12.85", "Crispy chunk of chicken, delicately sauteed, seasoned with imported orange peels with broccoli"],
      ["Sesame Chicken", "12.85", "Crispy golden tender chicken served in a mildly seasoned sauce with broccoli and sesame."],
      ["Bourbon Chicken", "12.85"], ["Black Pepper Chicken", "12.95"],
      ["Da Chian Chicken", "12.85", "Crispy chicken with celery, green pepper, broccoli, onion, and baby corn, sauteed with hot pepper in brown sauce"],
      ["Hunan Chicken", "11.85"], ["Chicken Szechuan Style", "11.85"], ["Kung Po Chicken", "11.85", "Chicken with peanuts, green peppers, carrots, baby corn and celery with spicy sauce"],
      ["Chicken with Garlic Sauce", "11.85"], ["Happy Family", "15.85", "Scallop, beef, chicken, roast pork, shrimp and veg."],
      ["Mongolian Beef", "12.40"], ["Shredded Beef with Garlic Sauce", "12.40"], ["Hunan Beef", "12.40"],
      ["Hunan Combination", "13.85", "Sliced tenderloin beef, chicken, and jumbo shrimp, sauteed with garden vegetables in a spicy Hunan style sauce."],
      ["Chow Shan Pan (Shrimp & Chicken)", "13.55", "Fresh shrimp and sliced chicken sauteed with garden vegetables in a hot, spicy brown sauce."],
      ["Beef & Scallop with Mixed Veg.", "13.55"],
      ["Shrimp with Garlic Sauce", "13.15"], ["Scallops with Garlic Sauce", "13.15"], ["Kung Po Shrimp", "13.15", "Shrimp with peanuts, green peppers, carrots, baby corn and celery sauteed with spicy sauce"],
      ["Orange Flavored Shrimp", "14.65"], ["Mongolian Delight", "13.85"], ["Seafood Delight", "15.85", "A special combination of shrimp, scallop, and crab meat, sauteed with garden vegetables and white sauce"],
      ["Seafood with Garlic Sauce", "15.85"], ["Dragon & Phoenix", "15.59"],
      ["Shredded Pork with Garlic Sauce", "11.40"], ["Bean Curd Szechuan Style", "11.15"], ["Broccoli Spears with Garlic Sauce", "10.60"],
      ["Buddha's Supreme (No Meat)", "10.95"], ["Fresh Mixed Veg.", "10.40"]
    ]}
  ],
  combos: [
    { title: "sec_combo", note: "note_combo", items: [
      ["Roast Pork Lo Mein", "10.55"], ["Chicken Lo Mein", "10.55"], ["Shrimp Lo Mein", "10.55"], ["Beef Lo Mein", "10.55"],
      ["General Tso's Chicken", "10.55"], ["Kung Po Chicken", "10.55"], ["Chicken with Cashew Nuts", "10.55"], ["Sesame Chicken", "10.55"],
      ["Chicken Chow Mein", "10.55"], ["Shrimp Chow Mein", "10.55"], ["Roast Pork with Chinese Vegetables", "10.55"],
      ["Shrimp with Lobster Sauce", "10.55"], ["Pepper Steak", "10.55"], ["Spare Ribs", "10.75"], ["Moo Goo Gai Pan", "10.55"],
      ["Roast Pork Egg Foo Young", "12.35"], ["Chicken with Broccoli", "10.55"], ["Beef with Broccoli", "10.55"],
      ["Sweet & Sour Pork", "10.55"], ["Sweet & Sour Chicken", "10.55"], ["Chicken with Mixed Vegetables", "10.55"],
      ["Beef with Mixed Vegetables", "10.55"], ["Shrimp with Mixed Vegetables", "10.55"], ["Beef with Mushrooms", "10.55"],
      ["Shrimp with Garlic Sauce", "10.55"], ["Chicken with Garlic Sauce", "10.55"], ["Hunan Chicken", "10.55"],
      ["Hunan Beef", "10.55"], ["Da Chian Chicken", "10.55"], ["Mongolian Beef", "10.55"],
      ["Vegetable Lo Mein", "10.55"], ["House Special Lo Mein", "10.55"], ["Boneless Spare Ribs", "10.75"]
    ]}
  ]
};

const TABS = {
  all: ["starters", "rice", "entrees", "specialties", "combos"],
  starters: ["starters"], rice: ["rice"], entrees: ["entrees"], specialties: ["specialties"], combos: ["combos"]
};

// ================= State & helpers =================
const DELIVERY_FEE = 3, DELIVERY_MIN = 15;
const CART = [];
const ITEMS = [];
let LANG = (() => {
  const saved = localStorage.getItem("gw_lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "en").slice(0, 2);
  return I18N[nav] ? nav : "en";
})();
let CURRENT_TAB = "all";
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const subtotal = () => CART.reduce((s, i) => s + i.price * i.qty, 0);
const itemCount = () => CART.reduce((s, i) => s + i.qty, 0);
const fulfilment = () => document.querySelector('input[name="fulfil"]:checked').value;
const field = id => document.getElementById(id).value.trim();

function T(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace("{" + k + "}", vars[k]); });
  return s;
}
function N(name) {
  if (LANG === "fr") return NAME_FR[name] || name;
  const e = NAME[name];
  if (!e) return name;
  return LANG === "zh" ? e[0] : LANG === "es" ? e[1] : name;
}
function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// ================= Menu =================
function renderMenu() {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";
  ITEMS.length = 0;
  TABS[CURRENT_TAB].forEach(key => {
    MENU[key].flatMap(section => {
      const MAX = 10, n = Math.ceil(section.items.length / MAX), size = Math.ceil(section.items.length / n);
      return Array.from({ length: n }, (_, k) => ({ ...section, note: k ? null : section.note, items: section.items.slice(k * size, (k + 1) * size) }));
    }).forEach(section => {
      const card = document.createElement("div");
      card.className = "menu-card";
      let html = `<h3>${T(section.title)}</h3>`;
      if (section.note) html += `<div class="note">${T(section.note)}</div>`;
      section.items.forEach(([name, price, desc]) => {
        const idx = ITEMS.push({ name, price: parseFloat(price), plus: String(price).includes("+") }) - 1;
        html += `<div class="item"><div class="name">${esc(N(name))}${desc ? `<span class="desc">${esc(N(desc))}</span>` : ""}</div>` +
          `<div class="price-wrap"><div class="price">$${price}</div>` +
          `<button class="add-btn" type="button" data-idx="${idx}" aria-label="${esc(T("add_label", { n: N(name) }))}">+</button></div></div>`;
      });
      card.innerHTML = html;
      grid.appendChild(card);
    });
  });
}

// ================= Cart =================
function addItem(idx) {
  const it = ITEMS[idx];
  const existing = CART.find(c => c.name === it.name);
  if (existing) existing.qty++;
  else CART.push({ name: it.name, price: it.price, plus: it.plus, qty: 1 });
  updateCart();
}
function changeQty(i, delta) {
  CART[i].qty += delta;
  if (CART[i].qty <= 0) CART.splice(i, 1);
  updateCart();
}
function totalsHTML(sub, fee) {
  return `<div><span>${T("subtotal")}</span><span>${money(sub)}</span></div>` +
    (fee ? `<div><span>${T("delivery_fee")}</span><span>${money(fee)}</span></div>` : "") +
    `<div class="grand"><span>${T("est_total")}</span><span>${money(sub + fee)}</span></div>`;
}
function updateCart() {
  document.getElementById("cart-count").textContent = itemCount();
  const lines = document.getElementById("cart-lines");
  const totals = document.getElementById("cart-totals");
  const note = document.getElementById("cart-empty-note");
  const goBtn = document.getElementById("go-checkout");
  if (!CART.length) {
    lines.innerHTML = "";
    totals.innerHTML = "";
    note.textContent = T("cart_empty");
    goBtn.disabled = true;
    return;
  }
  note.textContent = CART.some(c => c.plus) ? T("cart_plus") : "";
  goBtn.disabled = false;
  lines.innerHTML = CART.map((c, i) =>
    `<div class="cart-line">
       <div style="flex:1">${esc(N(c.name))}${c.plus ? " (+)" : ""}<br><small>${T("each", { p: money(c.price) })}</small></div>
       <div class="qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="${T("remove_one")}">&minus;</button>
         <strong style="margin:0 6px">${c.qty}</strong>
         <button type="button" data-qty="${i}" data-d="1" aria-label="${T("add_one")}">+</button></div>
       <div style="min-width:70px;text-align:right">${money(c.price * c.qty)}</div>
     </div>`).join("");
  totals.innerHTML = totalsHTML(subtotal(), 0);
}
function updateCheckoutTotals() {
  const delivery = fulfilment() === "delivery";
  document.getElementById("addr-row").classList.toggle("hidden", !delivery);
  document.getElementById("checkout-totals").innerHTML = totalsHTML(subtotal(), delivery ? DELIVERY_FEE : 0);
}

// Order summary is written in English so the restaurant staff reads it the same way every time.
function orderText() {
  const delivery = fulfilment() === "delivery";
  const timeSel = document.getElementById("f-time");
  const lines = ["GOLDEN WOK ORDER", `Type: ${delivery ? "Delivery" : "Pickup"}`, `Name: ${field("f-name")}`, `Phone: ${field("f-phone")}`];
  if (delivery) lines.push(`Address: ${field("f-addr")}`);
  lines.push(`When: ${({ asap: "As soon as possible", "30": "In 30 minutes", "60": "In 1 hour" })[timeSel.value]}`, "", "Items:");
  CART.forEach(c => lines.push(`- ${c.qty} x ${c.name}${c.plus ? " (+)" : ""} @ ${money(c.price)} = ${money(c.price * c.qty)}`));
  lines.push("", `Subtotal: ${money(subtotal())}`);
  if (delivery) lines.push(`Delivery fee: ${money(DELIVERY_FEE)}`);
  lines.push(`Estimated total (before tax): ${money(subtotal() + (delivery ? DELIVERY_FEE : 0))}`);
  const notes = field("f-notes");
  if (notes) lines.push(`Notes: ${notes}`);
  return lines.join("\n");
}

// ================= Open-now badge & hours =================
const HOURS = [
  ["mon", null], ["tue", "11:00 AM – 9:30 PM"], ["wed", "11:00 AM – 9:30 PM"], ["thu", "11:00 AM – 9:30 PM"],
  ["fri", "11:00 AM – 10:00 PM"], ["sat", "11:00 AM – 10:00 PM"], ["sun", "11:00 AM – 9:30 PM"]
];
const DAY_CODE = { Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri", Sat: "sat", Sun: "sun" };
let OPEN_STATE = null;
function computeOpen() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const day = parts.find(p => p.type === "weekday").value;
  const hour = Number(parts.find(p => p.type === "hour").value) % 24;
  const minute = Number(parts.find(p => p.type === "minute").value);
  const now = hour + minute / 60;
  const close = { Tue: 21.5, Wed: 21.5, Thu: 21.5, Fri: 22, Sat: 22, Sun: 21.5 }[day];
  const open = close !== undefined && now >= 11 && now < close;
  OPEN_STATE = { open, day, close };
}
function renderOpen() {
  if (!OPEN_STATE) computeOpen();
  const { open, day, close } = OPEN_STATE;
  document.getElementById("open-pill").classList.toggle("closed", !open);
  document.getElementById("open-text").textContent = open
    ? T("open_now", { t: T(close === 22 ? "t_10" : "t_930") })
    : (day === "Mon" ? T("closed_today") : T("closed_now"));
}
function renderHours() {
  const today = DAY_CODE[new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short" }).format(new Date())];
  document.getElementById("hours").innerHTML = HOURS.map(([code, h]) =>
    `<tr class="${code === today ? "today" : ""}"><td>${T("day_" + code)}</td><td>${h ? h : T("closed")}</td></tr>`).join("");
}

// ================= Language switch =================
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === LANG));
  document.querySelectorAll(".menu-tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === CURRENT_TAB));
  document.title = LANG === "zh" ? "金镬中餐 Golden Wok | 列克星敦" : LANG === "es" ? "Golden Wok | Restaurante chino | Lexington, KY" : "Golden Wok | Chinese Restaurant | Lexington, KY";
  renderMenu();
  renderHours();
  renderOpen();
  updateCart();
  if (document.getElementById("checkout-modal").classList.contains("open")) updateCheckoutTotals();
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang;
  localStorage.setItem("gw_lang", LANG);
  applyLang();
}));

// ================= Events =================
document.querySelectorAll(".menu-tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    CURRENT_TAB = btn.dataset.tab;
    applyLang();
  });
});
document.getElementById("menu-grid").addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addItem(Number(btn.dataset.idx));
});
document.getElementById("cart-open").addEventListener("click", () => openModal("cart-modal"));
document.getElementById("cart-lines").addEventListener("click", e => {
  const btn = e.target.closest("[data-qty]");
  if (btn) changeQty(Number(btn.dataset.qty), Number(btn.dataset.d));
});
document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
document.querySelectorAll(".overlay").forEach(o => o.addEventListener("click", e => { if (e.target === o) closeModal(o.id); }));
document.getElementById("go-checkout").addEventListener("click", () => {
  closeModal("cart-modal");
  document.getElementById("checkout-form").hidden = false;
  document.getElementById("thanks").classList.add("hidden");
  document.getElementById("form-error").style.display = "none";
  updateCheckoutTotals();
  openModal("checkout-modal");
});
document.querySelectorAll('input[name="fulfil"]').forEach(r => r.addEventListener("change", updateCheckoutTotals));
document.getElementById("checkout-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = document.getElementById("form-error");
  const delivery = fulfilment() === "delivery";
  let msg = "";
  if (!field("f-name")) msg = T("err_name");
  else if (!/^[\d\s()+-]{7,}$/.test(field("f-phone"))) msg = T("err_phone");
  else if (delivery && !field("f-addr")) msg = T("err_addr");
  else if (delivery && subtotal() < DELIVERY_MIN) msg = T("err_min", { min: money(DELIVERY_MIN), more: money(DELIVERY_MIN - subtotal()) });
  if (msg) { err.textContent = msg; err.style.display = "block"; return; }
  err.style.display = "none";
  const text = orderText();
  document.getElementById("order-text").value = text;
  document.getElementById("checkout-form").hidden = true;
  document.getElementById("thanks").classList.remove("hidden");
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = T("copied");
  } catch (_) {
    status.textContent = T("copy_manual");
  }
});

// Year, add-to-cart feedback, open badge refresh
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menu-grid").addEventListener("click", e => {
  if (!e.target.closest(".add-btn")) return;
  document.getElementById("cart-count").animate([{ transform: "scale(1)" }, { transform: "scale(1.6)" }, { transform: "scale(1)" }], { duration: 400, easing: "ease-out" });
});
setInterval(() => { computeOpen(); renderOpen(); }, 60000);

// Language strings only: the 3D/tilt and reveal effects are not touched here.
applyLang();

</script>
<script>
(function () {
  var TIP_PCT = 20;
  function tipAmount() { return subtotal() * TIP_PCT / 100; }
  updateCheckoutTotals = function () {
    var delivery = fulfilment() === "delivery";
    document.getElementById("addr-row").classList.toggle("hidden", !delivery);
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = tipAmount();
    document.getElementById("checkout-totals").innerHTML =
      '<div><span>' + T("subtotal") + '</span><span>' + money(sub) + '</span></div>' +
      (fee ? '<div><span>' + T("delivery_fee") + '</span><span>' + money(fee) + '</span></div>' : '') +
      '<div><span>' + T("tip_amount") + ' (' + TIP_PCT + '%)</span><span>' + money(tip) + '</span></div>' +
      '<div class="grand"><span>' + T("est_total") + '</span><span>' + money(sub + fee + tip) + '</span></div>';
  };
  orderText = function () {
    var delivery = fulfilment() === "delivery";
    var timeSel = document.getElementById("f-time");
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = tipAmount();
    var lines = ["GOLDEN WOK ORDER", "Type: " + (delivery ? "Delivery" : "Pickup"), "Name: " + field("f-name"), "Phone: " + field("f-phone")];
    if (delivery) lines.push("Address: " + field("f-addr"));
    lines.push("When: " + ({ asap: "As soon as possible", "30": "In 30 minutes", "60": "In 1 hour" })[timeSel.value], "", "Items:");
    CART.forEach(function (c) { lines.push("- " + c.qty + " x " + c.name + (c.plus ? " (+)" : "") + " @ " + money(c.price) + " = " + money(c.price * c.qty)); });
    lines.push("", "Subtotal: " + money(sub));
    if (delivery) lines.push("Delivery fee: " + money(DELIVERY_FEE));
    lines.push("Tip (" + TIP_PCT + "%): " + money(tip));
    lines.push("Estimated total (before tax): " + money(sub + fee + tip));
    var notes = field("f-notes");
    if (notes) lines.push("Notes: " + notes);
    return lines.join("\n");
  };
  document.querySelectorAll('input[name="tip"]').forEach(function (r) {
    r.addEventListener('change', function () { TIP_PCT = Number(r.value); updateCheckoutTotals(); });
  });
  document.querySelectorAll('input[name="fulfil"]').forEach(function (r) {
    r.addEventListener('change', updateCheckoutTotals);
  });
})();
</script>
<script>
(function () {
  var TIP_STATE = { mode: 'pct', pct: 20 };
  function currentTip() {
    if (TIP_STATE.mode === 'custom') return Math.max(0, parseFloat(document.getElementById('tip-custom').value) || 0);
    return subtotal() * TIP_STATE.pct / 100;
  }
  function tipLabel() { return TIP_STATE.mode === 'custom' ? '' : ' (' + TIP_STATE.pct + '%)'; }
  updateCheckoutTotals = function () {
    var delivery = fulfilment() === "delivery";
    document.getElementById("addr-row").classList.toggle("hidden", !delivery);
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = currentTip();
    document.getElementById("checkout-totals").innerHTML =
      '<div><span>' + T("subtotal") + '</span><span>' + money(sub) + '</span></div>' +
      (fee ? '<div><span>' + T("delivery_fee") + '</span><span>' + money(fee) + '</span></div>' : '') +
      '<div><span>' + T("tip_amount") + tipLabel() + '</span><span>' + money(tip) + '</span></div>' +
      '<div class="grand"><span>' + T("est_total") + '</span><span>' + money(sub + fee + tip) + '</span></div>';
  };
  orderText = function () {
    var delivery = fulfilment() === "delivery";
    var timeSel = document.getElementById("f-time");
    var sub = subtotal(), fee = delivery ? DELIVERY_FEE : 0, tip = currentTip();
    var lines = ["GOLDEN WOK ORDER", "Type: " + (delivery ? "Delivery" : "Pickup"), "Name: " + field("f-name"), "Phone: " + field("f-phone")];
    if (delivery) lines.push("Address: " + field("f-addr"));
    lines.push("When: " + ({ asap: "As soon as possible", "30": "In 30 minutes", "60": "In 1 hour" })[timeSel.value], "", "Items:");
    CART.forEach(function (c) { lines.push("- " + c.qty + " x " + c.name + (c.plus ? " (+)" : "") + " @ " + money(c.price) + " = " + money(c.price * c.qty)); });
    lines.push("", "Subtotal: " + money(sub));
    if (delivery) lines.push("Delivery fee: " + money(DELIVERY_FEE));
    lines.push("Tip" + (TIP_STATE.mode === 'custom' ? ' (custom)' : ' (' + TIP_STATE.pct + '%)') + ": " + money(tip));
    lines.push("Estimated total (before tax): " + money(sub + fee + tip));
    var notes = field("f-notes");
    if (notes) lines.push("Notes: " + notes);
    return lines.join("\n");
  };
  document.querySelectorAll('input[name="tip"]').forEach(function (r) {
    r.addEventListener('change', function () {
      var isCustom = r.value === 'custom';
      TIP_STATE.mode = isCustom ? 'custom' : 'pct';
      if (!isCustom) TIP_STATE.pct = Number(r.value);
      document.getElementById('tip-custom-row').classList.toggle('hidden', !isCustom);
      updateCheckoutTotals();
    });
  });
  document.getElementById('tip-custom').addEventListener('input', updateCheckoutTotals);
})();
</script>
<script>
(function () {
  function orderNow(e) {
    if (e) e.preventDefault();
    if (CART.length) {
      openModal('checkout-modal');
      updateCheckoutTotals();
    } else {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
  }
  document.querySelectorAll('a[href^="https://www.goldenwoklexington.com/menu"]').forEach(function (a) {
    a.addEventListener('click', orderNow);
  });
})();
</script>
<script>
// Order Online buttons never leave the page: capture-phase handler runs before any other click handling.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="goldenwoklexington.com/menu"]');
  if (!a) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (typeof CART !== 'undefined' && CART.length && typeof openModal === 'function') {
    openModal('checkout-modal');
    if (typeof updateCheckoutTotals === 'function') updateCheckoutTotals();
  } else {
    var m = document.getElementById('menu');
    if (m) m.scrollIntoView({ behavior: 'smooth' });
  }
}, true);
</script>
<script>
(function () {
  var YEARS = {
    Rat: '1960, 1972, 1984, 1996, 2008, 2020',
    Ox: '1961, 1973, 1985, 1997, 2009, 2021',
    Tiger: '1962, 1974, 1986, 1998, 2010, 2022',
    Rabbit: '1963, 1975, 1987, 1999, 2011, 2023',
    Dragon: '1964, 1976, 1988, 2000, 2012, 2024',
    Snake: '1965, 1977, 1989, 2001, 2013, 2025',
    Horse: '1966, 1978, 1990, 2002, 2014, 2026',
    Goat: '1967, 1979, 1991, 2003, 2015, 2027',
    Monkey: '1968, 1980, 1992, 2004, 2016, 2028',
    Rooster: '1969, 1981, 1993, 2005, 2017, 2029',
    Dog: '1970, 1982, 1994, 2006, 2018, 2030',
    Pig: '1971, 1983, 1995, 2007, 2019, 2031'
  };
  var DESC = {
    Rat: 'Clever, quick-witted and resourceful. First in the zodiac, linked to wealth and good beginnings.',
    Ox: 'Diligent, dependable and patient. Rewards hard work, steady effort and honesty.',
    Tiger: 'Brave, confident and energetic. Stands for courage, leadership and bold action.',
    Rabbit: 'Gentle, kind and cautious. Associated with peace, harmony and good fortune.',
    Dragon: 'Powerful, ambitious and charismatic. The most auspicious sign, tied to success and luck.',
    Snake: 'Wise, graceful and intuitive. Stands for insight, reflection and quiet strength.',
    Horse: 'Free-spirited, energetic and independent. 2026 favors movement, drive and new paths.',
    Goat: 'Calm, creative and compassionate. 2027 brings a gentler year of art, harmony and care.',
    Monkey: 'Playful, curious and inventive. Known for quick thinking and clever problem-solving.',
    Rooster: 'Observant, hardworking and confident. Values honesty, precision and taking pride in your work.',
    Dog: 'Loyal, honest and fair. Represents friendship, trust and protecting those you love.',
    Pig: 'Generous, sincere and compassionate. A sign of abundance, comfort and good fortune.'
  };
  document.querySelectorAll('.zodiac-item').forEach(function (el) {
    var n = el.querySelector('.en');
    if (!n) return;
    var y = YEARS[n.textContent.trim()];
    if (y) el.setAttribute('data-years', y);
    el.setAttribute('tabindex', '0');
    var d = DESC[n.textContent.trim()];
    if (d) el.setAttribute('data-desc', d);
  });
})();
</script>
<button class="chat-fab" id="chat-fab" type="button">Ask Golden Wok</button>
<div class="chat-panel" id="chat-panel" hidden>
  <div class="chat-head"><span>Golden Wok Assistant</span><button type="button" id="chat-close" aria-label="Close chat">&times;</button></div>
  <div class="chat-log" id="chat-log"></div>
  <form class="chat-form" id="chat-form">
    <input id="chat-input" type="text" maxlength="500" placeholder="Ask about our menu, hours or delivery" autocomplete="off">
    <button type="submit">Send</button>
  </form>
</div>
<script>
(function () {
  // Set this to your Cloudflare Worker URL after deploying (see worker/chat-worker.js).
  var ENDPOINT = 'https://golden-wok-chat.david-juni-works.workers.dev/chat';
  var fab = document.getElementById('chat-fab');
  var panel = document.getElementById('chat-panel');
  var log = document.getElementById('chat-log');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var history = [];
  var greeted = false;

  function add(role, text) {
    var d = document.createElement('div');
    d.className = 'chat-msg ' + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function open() {
    panel.hidden = false;
    if (!greeted) {
      greeted = true;
      add('bot', 'Hi! Ask me about our menu, hours, delivery, or how to order. For anything else, call (859) 266-0538.');
    }
    input.focus();
  }
  fab.addEventListener('click', function () { panel.hidden ? open() : (panel.hidden = true); });
  document.getElementById('chat-close').addEventListener('click', function () { panel.hidden = true; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    add('user', text);
    history.push({ role: 'user', content: text });
    var pending = add('bot', '...');
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-12) })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var reply = (j && j.reply) ? j.reply : 'Sorry, I could not answer that. Please call (859) 266-0538.';
      pending.textContent = reply;
      history.push({ role: 'assistant', content: reply });
    }).catch(function () {
      pending.textContent = 'Sorry, the assistant is unavailable right now. Please call (859) 266-0538.';
      history.pop();
    });
  });
})();
</script>
<script>
(function () {
  // Embedded Google Map above the directions card. Browsers on the live site show the map; some preview sandboxes block it.
  var card = document.querySelector('.map-link');
  if (!card || document.querySelector('.gw-map')) return;
  var f = document.createElement('iframe');
  f.className = 'gw-map';
  f.src = 'https://www.google.com/maps?q=3101+Richmond+Road+Suite+302+Lexington+KY+40509&output=embed';
  f.title = 'Golden Wok location on Google Maps';
  f.loading = 'lazy';
  f.referrerPolicy = 'no-referrer-when-downgrade';
  f.style.cssText = 'width:100%;height:340px;border:0;border-radius:14px;box-shadow:0 14px 36px rgba(60,30,10,.12);margin-bottom:16px;display:block;';
  card.parentNode.insertBefore(f, card);
})();
</script>
<script>
(function () {
  var target = new Date(2027, 1, 6);
  var days = Math.ceil((target - new Date()) / 86400000);
  var el = document.getElementById('lny-days');
  if (el) el.textContent = days > 0 ? String(days) + ' ' : '';
  var F = [
    'A good meal shared with good company is worth more than gold.',
    'Your next adventure begins with a single bite.',
    'Patience brings the best flavors, just as the wok rewards a careful cook.',
    'Good fortune is closer than you think. Dinner is on its way.',
    'A generous heart brings happiness to every table.',
    'The year ahead favors bold flavors and new friends.',
    'Something delicious is waiting for you this week.',
    'Luck follows those who share their table.'
  ];
  var btn = document.getElementById('cookie');
  var out = document.getElementById('fortune-text');
  if (!btn || !out) return;
  btn.addEventListener('click', function () {
    document.getElementById('lny-cookie').classList.add('cracked');
    out.textContent = F[Math.floor(Math.random() * F.length)];
    out.style.animation = 'none';
    void out.offsetWidth;
    out.style.animation = '';
  });
})();
</script>
<script>
(function () {
  var hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia('(hover: hover)').matches) return;
  var orbit = hero.querySelector('.orbit3d');
  var items = hero.querySelectorAll('.lantern, .spark');
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    if (orbit) orbit.style.translate = (x * 60) + 'px ' + (y * 40) + 'px';
    items.forEach(function (el) {
      var b = el.getBoundingClientRect();
      var dx = (b.left + b.width / 2) - e.clientX;
      var dy = (b.top + b.height / 2) - e.clientY;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var push = Math.max(0, 160 - d) * 0.45;
      el.style.translate = (dx / d * push) + 'px ' + (dy / d * push) + 'px';
    });
  });
  hero.addEventListener('pointerleave', function () {
    if (orbit) orbit.style.translate = '0px 0px';
    items.forEach(function (el) { el.style.translate = '0px 0px'; });
  });
})();
</script>
</body>
</html>
````
