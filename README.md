<div align="center">

# Golden Wok Website

Official website for **Golden Wok**, a Chinese restaurant in Lexington, Kentucky.

[![Jekyll build](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml/badge.svg)](https://github.com/AchillesThe300/Golden-Wok-Website/actions/workflows/jekyll-docker.yml)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-b3171c)
![License: MIT](https://img.shields.io/badge/license-MIT-e6b325)

[**Live site**](https://achillesthe300.github.io/Golden-Wok-Website/) · [Source code](https://github.com/AchillesThe300/Golden-Wok-Website)

<a href="https://achillesthe300.github.io/Golden-Wok-Website/"><img src="preview.jpg" alt="Golden Wok website preview" width="720"></a>

</div>

<div align="center">

| | |
|:---:|:---:|
| **Address** | 3101 Richmond Road, Suite 302, Lexington, KY 40509 |
| **Phone** | (859) 266-0538 |
| **Cuisines** | Szechuan, Hunan, Mandarin and New York style |
| **Languages** | English, 中文 (Chinese), Español and Français |

</div>

<h2 align="center">Screenshots</h2>

<div align="center">

<div align="center">

| Desktop | Mobile |
|:---:|:---:|
| <img src="preview.jpg" alt="Desktop view" width="480"> | <img src="screenshots/mobile.jpg" alt="Mobile view" width="220"> |

</div>

</div>

<h2 align="center">Features</h2>

<div align="center">

- Hero section with live open/closed status (Eastern Time)
- About section and cuisine overview
- Full menu with category tabs and an add-to-cart flow
- Checkout for pickup or delivery, with a tip selector and payment options
- Hours, location and directions
- Map, gallery and frequently asked questions
- Reviews section linking to Google and Yelp
- AI chat assistant for questions about hours, menu and ordering
- Lunar New Year countdown and fortune cookie

</div>

<h2 align="center">Ordering and payment</h2>

<div align="center">

Checkout builds a complete order summary from the customer's selections. Customers can then open the restaurant's ordering page to pay, or choose to pay at pickup or delivery. This site does not collect or store card details.

</div>

<h2 align="center">Technology</h2>

<div align="center">

| Area | Implementation |
|---|---|
| Frontend | HTML, CSS and vanilla JavaScript in one file, with no framework |
| Typography | Playfair Display, Trebuchet MS and Noto Sans SC |
| Hosting | GitHub Pages, built with Jekyll through GitHub Actions |
| Chat backend | Cloudflare Worker calling an AI model API |

</div>

<h2 align="center">Deploying the chat worker</h2>

<div align="center">

The AI chat assistant runs through a Cloudflare Worker so that the API key never reaches the browser. To deploy it:

1. Create a Worker in the Cloudflare dashboard and paste in the contents of `worker/chat-worker.js`, or deploy with Wrangler.
2. Add these settings under the Worker's Variables and Secrets:

| Name | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes (secret) | API key for the model provider |
| `ALLOWED_ORIGIN` | No | Website origin allowed to call the Worker, for example `https://achillesthe300.github.io`. If unset, any origin is allowed. |
| `MODEL` | No | Model name. Defaults to `claude-haiku-5-5`. |

3. Update the Worker URL in `index.html` so the chat widget points to your deployment.

Never commit API keys to the repository.

</div>

<h2 align="center">Project structure</h2>

<div align="center">

| Path | Description |
|---|---|
| `index.html` | The complete site: markup, CSS and JavaScript in one self-contained file |
| `worker/chat-worker.js` | Cloudflare Worker that relays chat messages to an AI model API |
| `preview.jpg`, `screenshots/` | Images used in this README |
| `CHANGELOG.md` | Version history |
| `LICENSE` | MIT license for the code |
| `.github/workflows/jekyll-docker.yml` | GitHub Actions workflow that builds the site on each push to `main` |
| `.github/workflows/codeql.yml` | CodeQL security scan of the JavaScript on each push, pull request and weekly |
| `.github/dependabot.yml` | Weekly updates for the GitHub Actions used in this repo |

</div>

<h2 align="center">Local development</h2>

<div align="center">

No build step is required. Open `index.html` in a browser, or serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

</div>

<h2 align="center">Maintenance</h2>

<div align="center">

| Content | Where to edit |
|---|---|
| Menu items and prices | `MENU` object in the script |
| Item name translations | `NAME` object in the script |
| Interface translations | `I18N` object (`en`, `zh`, `es` entries) |
| Hours | `HOURS` array in the script and the JSON-LD block in `<head>`. Keep both in sync. |
| Gallery images | Replace the placeholder tiles with real photos |

</div>

<h2 align="center">Deployment</h2>

<div align="center">

Pushes to `main` are published through GitHub Pages. The Jekyll workflow runs on every push and pull request to `main`.

</div>

<h2 align="center">License</h2>

<div align="center">

This project is licensed under the MIT License; see [LICENSE](LICENSE). The restaurant's name, menu, recipes, photos, and branding belong to Golden Wok and are not covered by this license.

</div>
