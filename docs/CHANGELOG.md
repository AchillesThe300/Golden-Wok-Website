# Changelog

All notable changes to this project are documented here.

## [2.0.0] - 2026-12-27

A full redesign of all five pages.

### Fixed
- The button that opens the ordering page works. It was blocked, so customers could not finish an order.
- The cart is kept when you change pages. It used to empty.
- A combination platter and the regular dish of the same name keep their own prices in the cart.
- Prices with a "+" now show both sizes (pint and quart, or small and large). The site used to say the "+" meant priced with rice.
- After closing on Sunday, the site says it opens Tuesday, not 11 AM the next day.
- "Create account" opens the sign-up form. It used to open the login page.
- The last checkout screen says clearly that the order has not reached the kitchen yet.

### Added
- An animated golden wok on the home page, and a turntable of six dishes you can spin.
- Fifteen original dish illustrations.
- The restaurant's own dish numbers, spicy marks, sides, drinks and sauces, and menu search.
- A birth year box for the Chinese zodiac.
- A holiday notice that removes itself after its last day.
- Every phrase in all four languages, including the ones that were only in English.

### Changed
- New colors, type and layout, with one clean stylesheet in place of about 1,200 lines of overrides.
- Menu, hours and text moved to `js/data.js`.
- The footer link to coupons is gone, because the restaurant's coupon page is empty.

## [1.1.0] - 2026-12-27

### Fixed
- Each page now keeps its own browser tab title. Before, every page showed the home page title.
- Removed the internal "replace these placeholder tiles" note from the gallery, which visitors could see.
- Removed the unused tip calculator code that was replaced by the checkout tip logic.

### Added
- Sections, the FAQ, gallery tiles and the trust bar fade up as they scroll into view.
- Adding an item sends a small gold dot from its + button to the cart.
- The chat panel and FAQ answers animate when they open.

### Fixed (phones and README)
- The header links wrap onto two lines on phones, so "Hours & Location" is no longer cut off.
- The footer hours no longer break "Closed Mon" across lines.
- The README describes the gallery as a section, not a photo gallery, since it still has placeholder tiles.

### Restored
- The About page shows its three pillar cards again (Cooked to order, Open kitchen, Four regional styles). They were missing from the page.

### Changed
- On phones the chat button is a small icon, so it no longer covers menu items and buttons.
- The About pillars fit the phone screen. They used to push the page sideways.
- Each page has its own search and share description, with a share image and a favicon.
- Escape closes the cart and checkout windows. Focus moves into the window when it opens and returns to the button that opened it.
- Language and menu category buttons report their selected state to screen readers.
- Motion is turned off for visitors whose devices ask for reduced motion, and the hero pointer effect is skipped for them.

## [1.0.0] - 2026-12-26

### Added
- Single-page website with menu, hours, location and cuisine overview
- Multilingual interface: English, Chinese, Spanish and French
- Menu category tabs and add-to-cart flow
- Checkout for pickup or delivery with tip selection and payment options
- Lunar New Year countdown and fortune cookie
- Illustrated zodiac section with mobile-friendly layout
- AI chat assistant served through a Cloudflare Worker
- GitHub Pages deployment with a Jekyll build workflow
