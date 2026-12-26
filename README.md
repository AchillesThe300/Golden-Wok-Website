# Golden Wok Website

Website for Golden Wok, a Chinese restaurant at 3101 Richmond Road, Suite 302, Lexington, KY 40509.

- Phone: (859) 266-0538
- Cuisines: Szechuan, Hunan, Mandarin and New York style
- Languages: English, 中文 (Chinese) and Español, switchable from the header

## What's on the page

- Hero with live open/closed status (Eastern Time)
- About and cuisine overview
- Full menu with category tabs and an add-to-cart flow
- Hours, location and directions
- Map, gallery placeholders and FAQ
- Reviews section linking to Google and Yelp
- Contact section with the online order and phone links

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
