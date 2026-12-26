<div align="center">

# Golden Wok Website

### 🏮 &nbsp; Golden Wok &nbsp; 🏮

**The official website of Golden Wok, a Chinese restaurant in Lexington, Kentucky.**

<br>

### ✨ *Traditional flavors, cooked to order in an open kitchen.* ✨

<br>

| 🏮 **Five elegant pages** | 🥡 **Order with ease** | 🌏 **Four languages** |
|:---:|:---:|:---:|
| Home, About, Menu, Visit and Order, linked by graceful Continue buttons | Pickup or delivery, pay online or at the counter, all from one cart | English, 中文, Español and Français, switched in one tap |
| 🎉 **Lunar New Year spirit** | 📱 **Made for phones** | 💬 **Chat assistant** |
| A live countdown, swinging lanterns and a fortune cookie | Compact header, swipeable menu tabs and a tidy checkout | An AI helper that answers questions about the menu and hours |

<br>

🌐 **[Visit the live site](https://achillesthe300.github.io/Golden-Wok-Website/)** &nbsp;·&nbsp; 💻 **[View the source](https://github.com/AchillesThe300/Golden-Wok-Website)** &nbsp;·&nbsp; 📜 **[PolyForm license](LICENSE)**

<br>

[![Jekyll build](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-b3171c)
![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-b3171c)

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="images/preview.jpg" alt="Golden Wok website preview" width="720"></a>

</div>

<div align="center">

| | |
|:---:|:---:|
| 📍 **Address** | 3101 Richmond Road, Suite 302, Lexington, KY 40509 |
| 📞 **Phone** | (859) 266-0538 |
| 🥢 **Cuisines** | Szechuan, Hunan, Mandarin and New York style |
| 🌏 **Languages** | English, 中文, Español and Français |

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">📸 &nbsp; Screenshots &nbsp; 📸</h2>

<div align="center">

| 🖥️ Desktop | 📱 Mobile |
|:---:|:---:|
| <img src="images/preview.jpg" alt="Desktop view" width="480"> | <img src="images/mobile.jpg" alt="Mobile view" width="220"> |

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">🏮 &nbsp; What the Site Includes &nbsp; 🏮</h2>

<div align="center">

| | |
|:---|:---|
| 📄 **Five pages** | Home, About, Menu, Visit and Order, with Continue buttons between them |
| 🕒 **Live status** | Open or closed right now, based on Eastern Time |
| 🥡 **Menu** | Category tabs and an add-to-cart button on every item |
| 🛒 **Checkout** | Pickup or delivery, with a tip option |
| 📍 **Visit** | Hours, location, directions, a map and a photo gallery |
| ⭐ **Reviews** | Links to Google and Yelp |
| 💬 **Chat assistant** | Answers questions about hours, the menu and ordering |
| 🎉 **Lunar New Year** | A live countdown and a fortune cookie |

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">🥡 &nbsp; How Ordering Works &nbsp; 🥡</h2>

<div align="center">

🛒 Checkout builds the order summary from what the customer chose. The customer can then open the restaurant's ordering page to pay, or pay when they pick up or receive the order. The website does not collect or store card details.

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">🚀 &nbsp; Quick Start &nbsp; 🚀</h2>

<div align="center">

⚡ No build step is needed. To preview the site on your computer, run this in the project folder:

```bash
python3 -m http.server 8000
```

🌐 Then open http://localhost:8000 in your browser.

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">🛠️ &nbsp; Making Changes &nbsp; 🛠️</h2>

<div align="center">

| ✏️ To change | 📄 Edit this |
|---|---|
| 🥡 Menu items and prices | The `MENU` object in `js/site.js` |
| 🏷️ Item names in other languages | The `NAME` and `NAME_FR` objects in `js/site.js` |
| 🌏 Text in each language | The `I18N` object in `js/site.js` (`en`, `zh`, `es`, `fr`) |
| 🕒 Opening hours | The `HOURS` array in `js/site.js` and the JSON-LD block in `<head>` of each page. Change both. |
| 🎨 Page layout and colors | `css/site.css` and the page's `.html` file |
| 🖼️ Gallery photos | Replace the placeholder tiles on `visit.html` with real photos |

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">💬 &nbsp; Setting Up the Chat Assistant &nbsp; 💬</h2>

<div align="center">

The chat assistant runs on a Cloudflare Worker, which keeps the API key off the website. To set it up:

1️⃣ Create a Worker in the Cloudflare dashboard and paste in `backend/chat-worker.js`, or deploy it with Wrangler.
2️⃣ Add these settings under the Worker's Variables and Secrets:

| 🔑 Name | ✅ Required | 📋 What it does |
|---|---|---|
| 🔑 `ANTHROPIC_API_KEY` | ✅ Yes (keep it secret) | Your API key for the AI model |
| 🛡️ `ALLOWED_ORIGIN` | ⚪ No | The only website allowed to use the Worker, such as `https://achillesthe300.github.io`. If you leave it out, any website can use it. |
| 🧠 `MODEL` | ⚪ No | The model name. The default is `claude-haiku-5-5`. |

3️⃣ Update the `ENDPOINT` address in `js/site.js` so the chat box connects to your Worker.

> 🔐 **Never put API keys in the repository.**

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">📁 &nbsp; Project Files &nbsp; 📁</h2>

<div align="center">

| 📂 File or folder | 📝 What it is |
|---|---|
| 🏠 `index.html`, `about.html`, `menu.html`, `visit.html`, `order.html` | The five pages of the website |
| 🎨 `css/site.css` | The styles shared by all pages |
| ⚙️ `js/site.js` | The menu, language, cart, hours, checkout and chat scripts shared by all pages |
| 🤖 `backend/chat-worker.js` | The Worker that sends chat messages to the AI |
| 🖼️ `images/` | Screenshots and preview images for this README |
| 🗒️ `docs/CHANGELOG.md` | A list of changes by version |
| 📜 `LICENSE` | The license terms for the code |
| 🛡️ `docs/SECURITY.md` | How to report a security problem |
| 🔄 `.github/workflows/` | Automated checks: the site build and the CodeQL security scan |
| 🤝 `.github/dependabot.yml` | Weekly updates for the tools the build uses |

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">🌐 &nbsp; Deployment &nbsp; 🌐</h2>

<div align="center">

🚀 **Every push to `main` is published to GitHub Pages automatically.**

</div>


<div align="center">✦ ✦ ✦</div>

<h2 align="center">📜 &nbsp; License &nbsp; 📜</h2>

<div align="center">

🧾 The code is licensed under the **PolyForm Noncommercial License 1.0.0**, which allows viewing, copying and changing it for noncommercial purposes only. Business use needs permission from the author. See [LICENSE](LICENSE). The restaurant's name, menu, recipes, photos and branding belong to Golden Wok and are not part of this license.

</div>
