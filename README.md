<div align="center">

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="images/banner.svg" alt="Golden Wok. Traditional flavors, cooked to order in an open kitchen." width="100%"></a>

<br>

The official website of **Golden Wok**, a Chinese restaurant in Lexington, Kentucky.<br>
Browse the menu, build an order, and find the restaurant, in four languages.

<br>

### [Visit the live site](https://achillesthe300.github.io/Golden-Wok-Website/)

[See the menu](https://achillesthe300.github.io/Golden-Wok-Website/menu.html) &nbsp;·&nbsp; [Change something](#change-something) &nbsp;·&nbsp; [How it works](#how-ordering-works) &nbsp;·&nbsp; [For developers](#for-developers) &nbsp;·&nbsp; [Changelog](docs/CHANGELOG.md)

<br>

[![Build](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml)
[![CodeQL](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/codeql.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/codeql.yml)
![No build step](https://img.shields.io/badge/build%20step-none-b3171c)
![Languages](https://img.shields.io/badge/languages-EN%20%C2%B7%20%E4%B8%AD%E6%96%87%20%C2%B7%20ES%20%C2%B7%20FR-b3171c)
[![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-b3171c)](LICENSE)

</div>

<br>

## See it move

<div align="center">

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="images/demo.webp" alt="A short tour: the home page, glass cards that tilt and light up, jumping to a dish from its Popular card, adding it to the cart, and choosing a quart" width="820"></a>

<sub>Frosted glass with lanterns, gold coins and red envelopes drifting behind it. The light follows your mouse.</sub>

</div>

<br>

## What guests can do

| | |
|:---|:---|
| **Browse 154 dishes** | Filter by category, or tap a Popular card to jump straight to that dish |
| **Pick a size** | 48 dishes come as a pint or quart (small or large for spare ribs), and the price follows |
| **Keep an order going** | The cart stays in view and is remembered for 12 hours, even when changing pages |
| **Check out** | Pickup or delivery, a time, a note for the kitchen, a tip, and a clear total |
| **Know before they go** | Open or closed right now in Lexington time, with hours, a map and directions |
| **Ask a question** | A chat assistant answers questions about hours, delivery and ordering |
| **Have some fun** | Crack a fortune cookie, count down to Lunar New Year, and look up a zodiac sign |

<br>

<div align="center">

| Home | Menu | Cart |
|:---:|:---:|:---:|
| <img src="images/mobile.jpg" alt="The home page on a phone" width="250"> | <img src="images/menu.jpg" alt="The soup section on a phone, with a badge showing two in the cart" width="250"> | <img src="images/cart.jpg" alt="The cart on a phone, with a size choice for dishes that have two sizes" width="250"> |

</div>

### In four languages

<div align="center">

<img src="images/languages.webp" alt="The Popular dishes in English, Chinese, Spanish and French" width="820">

</div>

<br>

## The restaurant

| | |
|:---|:---|
| **Find us** | [3101 Richmond Road, Suite 302, Lexington, KY 40509](https://www.google.com/maps/search/?api=1&query=3101+Richmond+Road+Suite+302+Lexington+KY+40509) |
| **Call** | (859) 266-0538 |
| **Hours** | Tuesday to Thursday and Sunday, 11 AM to 9:30 PM<br>Friday and Saturday, 11 AM to 10 PM<br>Closed Monday |
| **Pickup** | About 20 minutes |
| **Delivery** | About 45 minutes. $3 within 4 miles, with a $15 minimum |
| **Cooking** | Szechuan, Hunan, Mandarin and New York style |

<br>

## How ordering works

```mermaid
flowchart LR
    A["Pick dishes<br>and sizes"] --> B["Checkout<br>pickup or delivery, tip"]
    B --> C["Order is written up<br>and copied"]
    C --> D{"Place it"}
    D -->|"Online"| E["Ordering page<br>goldenwoklexington.com"]
    D -->|"By phone"| F["Call<br>(859) 266-0538"]
```

> [!IMPORTANT]
> This website does not send orders to the kitchen. It writes the order up, and the guest places it on the restaurant's ordering page or by phone. It never asks for or stores card details.

<br>

## Change something

You can edit the site right on GitHub, with nothing to install:

1. Open the file from the table below and click the pencil icon.
2. Press <kbd>Ctrl</kbd>+<kbd>F</kbd> (<kbd>⌘</kbd>+<kbd>F</kbd> on a Mac) and search for what you want to change.
3. Change it, then click **Commit changes**. The live site updates in about a minute.

**To change a price,** open [`js/site.js`](js/site.js), search for the dish, and edit the number. Keep the quotes:

```js
["Wonton Soup", "3.85+"], ["Egg Drop Soup", "3.65+"],
```

A `+` means the dish has a larger size too. Its price is in `LARGE_PRICE`, further down in the same file:

```js
"Wonton Soup": 6.05, "Wonton Egg Drop Soup": 6.05,
```

| To change | Where |
|:---|:---|
| **Dishes and prices** | `MENU` and `LARGE_PRICE` in [`js/site.js`](js/site.js). The four Popular cards have their own prices in [`menu.html`](menu.html) |
| **Any wording** | `I18N` and `MORE_TEXT` in [`js/site.js`](js/site.js). Change all four languages |
| **Dish names in other languages** | `NAME` (Chinese, Spanish) and `NAME_FR` (French) in [`js/site.js`](js/site.js) |
| **Delivery fee and minimum** | `DELIVERY_FEE` and `DELIVERY_MIN` in [`js/site.js`](js/site.js), and the sentences that mention them in `I18N` |
| **Gallery photos** | The four placeholder tiles in [`visit.html`](visit.html) |
| **Main colors** | The first lines of [`css/site.css`](css/site.css) |
| **Glass and motion** | [`css/glass.css`](css/glass.css) and [`js/glass.js`](js/glass.js). To switch the effect off, remove those two lines from each page |

<details>
<summary><b>Opening hours</b> are in five places, so change them all together</summary>

<br>

1. `HOURS` in `js/site.js`, the table on the Visit page
2. `computeOpen()` in `js/site.js`, which decides open or closed. It uses 24-hour numbers, so 9:30 PM is `21.5`
3. `f_hrs` in `I18N` in `js/site.js`, the line at the bottom of every page, in four languages
4. `openingHoursSpecification` near the top of each `.html` page, which Google reads
5. `SYSTEM` in `backend/chat-worker.js`, which the chat assistant reads. Paste the updated file into your Cloudflare Worker too, because it does not update by itself

If the closed day changes, also update the messages that mention Tuesday: `closed_today` and `closed_sun` in `I18N`.

</details>

<details>
<summary><b>Lunar New Year</b> mostly takes care of itself</summary>

<br>

The countdown moves on to the next year by itself, with dates set through 2032 in `NEW_YEARS` in `js/site.js`. Once a year, move the highlighted signs in `about.html`, and update the "Year of the…" title and sentence (`zod_title` and `zod_p` in `I18N`).

</details>

<br>

## For developers

Plain HTML, CSS and JavaScript. No framework, no dependencies, no build step. To run it on your computer:

```bash
git clone https://github.com/AchillesThe300/Golden-Wok-Website.git
cd Golden-Wok-Website
python3 -m http.server 8000
```

Then open http://localhost:8000.

<details>
<summary><b>What is in the project</b></summary>

<br>

```text
.
├── index.html               Home
├── about.html               Story, cuisines and Chinese zodiac
├── menu.html                Popular dishes and the full menu
├── visit.html               Hours, map, gallery, FAQ and reviews
├── order.html               How to order, and account links
├── css/
│   ├── site.css             Layout, colors and type
│   └── glass.css            Frosted-glass look and its motion
├── js/
│   ├── site.js              Menu, languages, cart, checkout, hours and chat
│   └── glass.js             Drifting pieces, moving light and card tilt
├── backend/chat-worker.js   Cloudflare Worker behind the chat assistant
├── images/                  Pictures for this page and for link previews
├── docs/                    Changelog and security policy
└── .github/                 Build check, CodeQL and Dependabot
```

</details>

<details>
<summary><b>How the glass stays fast and readable</b></summary>

<br>

- The page measures its own frame rate after loading and while scrolling. If it struggles, it switches to a lighter version with no live blur.
- Phones get fewer live blurs from the start, and only the pieces on screen move.
- Text contrast on the glass was measured while the pieces drift behind it.
- Device settings for reduced motion, reduced transparency and high contrast are respected.

</details>

<details>
<summary><b>Set up the chat assistant</b></summary>

<br>

The chat box talks to a small Cloudflare Worker, which holds the AI key so it never reaches the browser. The assistant answers questions only. It does not take orders.

```mermaid
flowchart LR
    W["Chat box"] <-->|"question and answer"| CF["Cloudflare Worker<br>keeps the key"]
    CF <--> AI["Anthropic API"]
```

1. Create a Worker in the Cloudflare dashboard and paste in `backend/chat-worker.js`, or deploy it with Wrangler.
2. Add these under the Worker's Variables and Secrets:

   | Name | Required | What it does |
   |:---|:---|:---|
   | `ANTHROPIC_API_KEY` | Yes, as a secret | Your API key |
   | `ALLOWED_ORIGIN` | Recommended | The only site allowed to use the Worker, such as `https://achillesthe300.github.io`. Without it, any site can |
   | `MODEL` | No | The AI model. The default is `claude-haiku-5-5` |

3. Put your Worker's address in `ENDPOINT` in `js/site.js`.

> [!CAUTION]
> Never put an API key in this repository.

</details>

<details>
<summary><b>Publishing and checks</b></summary>

<br>

Every push to `main` goes live on GitHub Pages by itself. Other branches go live once they are merged into `main`.

Each pull request, and each push to `main`, runs a test build and a CodeQL security scan. CodeQL also runs every week, and Dependabot keeps the GitHub Actions up to date.

</details>

**Found a security problem?** Please don't open a public issue. Follow [the security policy](docs/SECURITY.md).

<br>

## License

The code is under the [PolyForm Noncommercial License 1.0.0](LICENSE): free to view, copy and change for noncommercial use. Business use needs the author's permission. The required copyright notice is in [NOTICE](NOTICE).

The Golden Wok name, menu, recipes, photos and branding belong to the restaurant and are not covered by this license.

<div align="center">
<br>

**[Visit Golden Wok](https://achillesthe300.github.io/Golden-Wok-Website/)** &nbsp;·&nbsp; 3101 Richmond Road, Suite 302, Lexington &nbsp;·&nbsp; (859) 266-0538

</div>
