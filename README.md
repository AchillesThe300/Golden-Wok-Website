<div align="center">

# Golden Wok Website

### Traditional flavors, cooked to order in an open kitchen.

The official website of **Golden Wok**, a Chinese restaurant in Lexington, Kentucky.

<br>

[![Jekyll build](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-b3171c)
![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-b3171c)

<br>

**[Live site](https://achillesthe300.github.io/Golden-Wok-Website/)** &nbsp;◆&nbsp; **[Source code](https://github.com/AchillesThe300/Golden-Wok-Website)** &nbsp;◆&nbsp; **[License](LICENSE)**

<br>

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="images/preview.jpg" alt="Golden Wok website preview" width="720"></a>

</div>

---

## At a Glance

| | |
|:---|:---|
| **Address** | 3101 Richmond Road, Suite 302, Lexington, KY 40509 |
| **Phone** | (859) 266-0538 |
| **Cuisines** | Szechuan, Hunan, Mandarin and New York style |
| **Languages** | English, 中文, Español and Français |

**Contents:** [Screenshots](#screenshots) · [Features](#features) · [How ordering works](#how-ordering-works) · [Quick start](#quick-start) · [Making changes](#making-changes) · [Chat assistant setup](#chat-assistant-setup) · [Project files](#project-files) · [Deployment](#deployment) · [License](#license)

---

## Screenshots

| Desktop | Mobile |
|:---:|:---:|
| <img src="images/preview.jpg" alt="Desktop view" width="480"> | <img src="images/mobile.jpg" alt="Mobile view" width="220"> |

---

## Features

| Feature | What it includes |
|:---|:---|
| **Five pages** | Home, About, Menu, Visit and Order, with Continue buttons between them |
| **Live status** | Open or closed right now, based on Eastern Time |
| **Menu** | Category tabs and an add-to-cart button on every item |
| **Checkout** | Pickup or delivery, with a tip option. Escape closes the cart and checkout, and focus returns to the button that opened them |
| **Visit** | Hours, location, directions, a map and a gallery section |
| **Reviews** | Links to Google and Yelp |
| **Chat assistant** | Answers questions about hours, the menu and ordering |
| **Lunar New Year** | A live countdown and a fortune cookie |
| **Motion** | Sections fade in as you scroll, adding an item sends a gold dot to the cart, and everything calms down for visitors who ask for reduced motion |
| **Accessibility** | Keyboard-friendly dialogs, selected-state labels on the language and menu buttons, and a favicon |

---

## How Ordering Works

Checkout builds the order summary from what the customer chose. The customer can then open the restaurant's ordering page to pay, or pay when they pick up or receive the order.

The website does not collect or store card details.

---

## Quick Start

No build step is needed. To preview the site on your computer, run this in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

---

## Making Changes

| To change | Edit this |
|:---|:---|
| Menu items and prices | The `MENU` object in `js/site.js` |
| Item names in other languages | The `NAME` and `NAME_FR` objects in `js/site.js` |
| Text in each language | The `I18N` object in `js/site.js` (`en`, `zh`, `es`, `fr`) |
| Opening hours | The `HOURS` array in `js/site.js` and the JSON-LD block in `<head>` of each page. Change both. |
| Page layout and colors | `css/site.css` and the page's `.html` file |
| Motion (scroll reveals, cart animation) | The "More motion" section at the end of `css/site.css`, and the last block of `js/site.js`. Motion is skipped for visitors who ask for reduced motion. |
| Search and share text for a page | The `<meta>` tags in the `<head>` of that page |
| Gallery photos | Replace the placeholder tiles on `visit.html` with real photos |

---

## Chat Assistant Setup

The chat assistant runs on a Cloudflare Worker, which keeps the API key off the website.

1. Create a Worker in the Cloudflare dashboard and paste in `backend/chat-worker.js`, or deploy it with Wrangler.
2. Add these settings under the Worker's Variables and Secrets:

| Name | Required | What it does |
|:---|:---|:---|
| `ANTHROPIC_API_KEY` | Yes (keep it secret) | Your API key for the AI model |
| `ALLOWED_ORIGIN` | No | The only website allowed to use the Worker, such as `https://achillesthe300.github.io`. If you leave it out, any website can use it. |
| `MODEL` | No | The model name. The default is `claude-haiku-5-5`. |

3. Update the `ENDPOINT` address in `js/site.js` so the chat box connects to your Worker.

> **Never put API keys in the repository.**

---

## Project Files

| File or folder | What it is |
|:---|:---|
| `index.html`, `about.html`, `menu.html`, `visit.html`, `order.html` | The five pages of the website |
| `css/site.css` | The styles shared by all pages |
| `js/site.js` | The menu, language, cart, hours, checkout and chat scripts shared by all pages |
| `backend/chat-worker.js` | The Worker that sends chat messages to the AI |
| `images/` | Screenshots and preview images for this README |
| `docs/CHANGELOG.md` | A list of changes by version |
| `docs/SECURITY.md` | How to report a security problem |
| `LICENSE`, `NOTICE` | The license terms for the code, and the required copyright notice |
| `.github/workflows/` | Automated checks: the site build and the CodeQL security scan |
| `.github/dependabot.yml` | Weekly updates for the tools the build uses |

---

## Deployment

**Every push to `main` is published to GitHub Pages automatically.** Work on other branches goes live only after it is merged into `main`.

---

## License

The code is licensed under the **PolyForm Noncommercial License 1.0.0**. It allows viewing, copying and changing the code for noncommercial purposes only. Business use needs permission from the author. See [LICENSE](LICENSE).

The restaurant's name, menu, recipes, photos and branding belong to Golden Wok and are not part of this license.

The required copyright notice is in [NOTICE](NOTICE).
