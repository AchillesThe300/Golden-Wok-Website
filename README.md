<div align="center">

# Golden Wok

### Traditional flavors, cooked to order in an open kitchen.

The official website of **Golden Wok**, a Chinese restaurant in Lexington, Kentucky.

<br>

[![Jekyll build](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml)
[![CodeQL](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/codeql.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/codeql.yml)
![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-b3171c)
![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-b3171c)

![HTML5](https://img.shields.io/badge/HTML5-7d0f13?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-7d0f13?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-7d0f13?logo=javascript&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-7d0f13?logo=cloudflare&logoColor=white)

<br>

**[Visit the live site](https://achillesthe300.github.io/Golden-Wok-Website/)** &nbsp;·&nbsp; **[Changelog](docs/CHANGELOG.md)** &nbsp;·&nbsp; **[Security policy](docs/SECURITY.md)** &nbsp;·&nbsp; **[License](LICENSE)**

<br>

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="images/preview.jpg" alt="Golden Wok homepage on a desktop screen" width="820"></a>

</div>

---

## At a glance

| | |
|:---|:---|
| **Address** | 3101 Richmond Road, Suite 302, Lexington, KY 40509 |
| **Phone** | (859) 266-0538 |
| **Hours** | Tue–Thu & Sun 11 AM–9:30 PM · Fri–Sat 11 AM–10 PM · Closed Mon |
| **Cuisines** | Szechuan, Hunan, Mandarin and New York style |
| **Languages** | English, 中文, Español and Français |
| **Ordering** | Pickup (about 20 min) or delivery (about 45 min). Delivery is $3 within 4 miles, with a $15 minimum. |

---

## Screenshots

<div align="center">

| Desktop | Mobile |
|:---:|:---:|
| <img src="images/preview.jpg" alt="Desktop view of the homepage" width="480"> | <img src="images/mobile.jpg" alt="Mobile view of the homepage" width="220"> |

</div>

---

## Highlights

| | |
|:---|:---|
| **The wok** | A golden wok on the home page that tosses by itself, and harder when you tap it |
| **The turntable** | A spinning table of six dishes. Drag it, tap a plate, or use the arrows |
| **Menu and cart** | 173 items with the restaurant's own dish numbers, both sizes, spicy marks and a search box. The cart is kept while you move between pages |
| **Checkout** | Pickup or delivery, a tip of 10, 15, 20 or 25 percent (or a custom amount), and a clear total |
| **Four languages** | English, 中文, Español and Français. The choice is remembered on the device |
| **Live status** | Open or closed right now, and when the doors open next, based on Eastern Time |
| **Lunar New Year** | A countdown to the next new year (dates set through 2032) and a fortune cookie to crack |
| **Chinese zodiac** | Enter a birth year to find your animal |
| **Holiday notice** | A message across the top of every page that disappears by itself after its last day |
| **Visit page** | Hours, a map, a gallery section, frequently asked questions and reviews |
| **Chat assistant** | Answers questions about hours, the menu, delivery and ordering |
| **Motion** | Swaying lanterns, plates that roll into place, and a dish that flies to the cart when you add it |
| **Accessibility** | Keyboard-friendly dialogs, selected states announced to screen readers, and reduced motion respected |

---

## How ordering works

Checkout writes up the order with dish numbers and sizes and copies it to the clipboard. **It does not send the order to the kitchen.** The last screen says so, and the customer then places the order on the restaurant's ordering page or by phone.

```mermaid
flowchart LR
    A["Build the order<br>from the menu"] --> B["Checkout<br>pickup or delivery, tip"]
    B --> C["Order written up<br>and copied"]
    C --> D{"Place it"}
    D -->|"Online"| E["Ordering page<br>goldenwoklexington.com"]
    D -->|"By phone"| F["Call the restaurant"]
```

The website never collects or stores card details.

---

## Chat assistant

The chat box sends the conversation to a Cloudflare Worker. The Worker holds the AI API key, so the key never reaches the browser. The assistant answers questions only. It does not take orders.

```mermaid
flowchart LR
    W["Chat box on the website"] -->|"question"| CF["Cloudflare Worker"]
    CF -->|"API key stays here"| AI["Anthropic API"]
    AI -->|"answer"| CF
    CF -->|"answer"| W
```

---

## Tech stack

| Layer | Tools |
|:---|:---|
| **Pages** | HTML5, CSS3 and vanilla JavaScript. There is no build step. |
| **Typography** | Caprasimo, Figtree and Noto Sans SC from Google Fonts |
| **Artwork** | Original SVG illustrations. No stock photos. |
| **Hosting** | GitHub Pages, published from `main` |
| **Chat backend** | Cloudflare Worker calling the Anthropic API |
| **Checks** | Jekyll build workflow, CodeQL code scanning, and Dependabot for GitHub Actions |

---

## Pages

| Page | What it covers |
|:---|:---|
| **Home** (`index.html`) | The wok, open status, the dish turntable, Lunar New Year, hours and address |
| **About** (`about.html`) | The restaurant's story, cuisines and the Chinese zodiac |
| **Menu** (`menu.html`) | The full menu with search and a category bar that follows you |
| **Visit** (`visit.html`) | Hours, map and directions, gallery, FAQ and reviews |
| **Order** (`order.html`) | Three steps to order and links to the restaurant's account pages |

---

## Quick start

No build step is needed. Python 3 is enough to preview the site. Run this in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

---

## Making changes

| To change | Edit this |
|:---|:---|
| Menu items, prices and sizes | `MENU` in `js/data.js` |
| Dish names in other languages | `NAMES` in `js/data.js` |
| Text in each language | `I18N` in `js/data.js` (`en`, `zh`, `es`, `fr`) |
| Holiday notice | `NOTICE` in `js/data.js`. Set the last day and the message. |
| Opening hours | `HOURS` in `js/data.js`, the `openingHoursSpecification` block in each page's `<head>`, and the hours in the `SYSTEM` prompt in `backend/chat-worker.js` |
| Delivery fee and minimum | `DELIVERY_FEE` and `DELIVERY_MIN` in `js/data.js`, and the sentences that mention them in `I18N` |
| Lunar New Year dates | `LUNAR` in `js/data.js` |
| Dishes on the turntable | `TABLE` in `js/site.js` |
| Gallery photos | The placeholder tiles on `visit.html` |
| Colors and fonts | The variables at the top of `css/site.css` |
| Search and share text | The `<meta>` tags in the `<head>` of each page |
| Share image | `images/share.jpg` (1200 by 630) |

---

## Chat assistant setup

<details>
<summary><strong>Deploy the Worker and connect the chat box</strong></summary>

<br>

1. Create a Worker in the Cloudflare dashboard and paste in `backend/chat-worker.js`, or deploy it with Wrangler.
2. Add these settings under the Worker's Variables and Secrets:

| Name | Required | What it does |
|:---|:---|:---|
| `ANTHROPIC_API_KEY` | Yes (keep it secret) | Your API key for the AI model |
| `ALLOWED_ORIGIN` | No | The only website allowed to use the Worker, such as `https://achillesthe300.github.io`. If you leave it out, any website can use it. |
| `MODEL` | No | The model name. The default is `claude-haiku-5-5`. |

3. Update the `CHAT_URL` address in `js/site.js` so the chat box connects to your Worker.

> **Never put API keys in the repository.**

</details>

---

## Project structure

```text
.
├── index.html               Home
├── about.html               About
├── menu.html                Menu
├── visit.html               Hours, location, gallery, FAQ, reviews
├── order.html               How to order and account links
├── css/site.css             Styles shared by all pages
├── js/data.js               Menu, hours, notices and all text. Edit this one.
├── js/site.js               Language, cart, checkout, hours, turntable and chat
├── js/wok.js                The animated wok on the home page
├── backend/chat-worker.js   Cloudflare Worker for the chat assistant
├── images/dishes/           Dish illustrations
├── images/                  Icon, share image and README previews
├── docs/                    Changelog and security policy
├── .github/                 Build and CodeQL workflows, Dependabot
├── LICENSE and NOTICE       License terms and the required copyright notice
└── README.md                You are here
```

---

## Deployment and checks

**Every push to `main` is published to GitHub Pages automatically.** Work on other branches goes live only after it is merged into `main`.

Each pull request and each push to `main` runs:

- **Jekyll site CI**, which builds the site in a Jekyll container.
- **CodeQL**, which scans the JavaScript for security issues. It also runs every week.

Dependabot checks the GitHub Actions used by the workflows every week.

---

## Security

Please do not open a public issue for a security problem. Follow the steps in [docs/SECURITY.md](docs/SECURITY.md). That policy covers this website's code. It does not cover the restaurant's separate ordering service.

---

## License

The code is licensed under the **PolyForm Noncommercial License 1.0.0**. It allows viewing, copying and changing the code for noncommercial purposes only. Business use needs permission from the author. See [LICENSE](LICENSE).

The restaurant's name, menu, recipes, photos and branding belong to Golden Wok and are not part of this license. The required copyright notice is in [NOTICE](NOTICE).

<div align="center">

<br>

<a href="#golden-wok">Back to top</a>

</div>
