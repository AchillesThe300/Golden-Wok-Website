# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Added (side orders)
- A Side Orders section on the menu, with its own button: boiled rice in two sizes, crispy noodles, fortune cookies, Yum Yum sauce and soda. Names and prices are as on the restaurant's online menu.

### Added (automatic check)
- After every change GitHub checks the opening hours, the menu, the wording in all four languages, and every link and picture. It says in plain words what is wrong, in which file and on which line. It replaces the Jekyll test build, which only copied the files and could not find mistakes.

### Added (dish window)
- Pressing a popular dish, or any dish on the menu, opens a window with a large 3D picture, its sizes, its combination platter, a quantity and "Add to cart".
- A message confirms what was added, with Undo and View cart.
- The popular dishes on the menu page have an "Add to cart" button, like on the home page.
- A wok over a fire on the home page, with the time an order would be ready. Pressing it tosses the wok.
- Pictures on the menu categories and beside each dish in the cart.
- A link to a dish, such as `menu.html?dish=Wonton%20Soup`, opens its window.

### Changed (speed)
- All pages draw about twice as smoothly on computers.

### Fixed (ordering)
- The top of the checkout was cut off on screens shorter than the form, so phones could not reach the choice of pickup or delivery.
- Orders could ask for "as soon as possible" while the restaurant was closed or about to close. Checkout now offers the times left today, and says so when it is too late or the restaurant is closed. It takes no orders for another day.
- The Tab key no longer leaves an open cart or checkout window.

### Added (ordering)
- The cart shows how much is missing for delivery, and offers three small extras.
- "Same as last time?" adds the dishes of the last order again. Only the dishes are kept, on the guest's own device.
- Checkout lists what is being ordered, with a link to change it.

### Changed (menu)
- Every section of the menu has a moving 3D picture.
- The menu page draws about three times as many frames a second on a computer.
- Popular dishes sit side by side on phones, so the page is shorter.

### Added (3D pictures)
- Moving 3D models: the seal, lanterns and coins, a fortune cookie that breaks open, the four guest favorites on steaming plates, all twelve zodiac animals, and small pictures on the cards.
- Moving the mouse across a dish turns the plate.
- The README has a 3D banner, 3D cards, a section with the dishes and zodiac animals, and a new tour.
- They load just before they are needed. If one cannot load, the flat version stays. They hold still for visitors who ask for less motion.

### Fixed (Hours page)
- The page no longer jumps while the hours table fills in.

### Added (motion)
- Fireworks over the welcome. Tapping the red background sends one up.
- An entrance: the lanterns drop in, the seal stamps down and the name lands letter by letter.
- Coins and red paper fly when a fortune cookie is cracked and when an order is ready.
- Pages glide into each other, and the header stays in place (in browsers that support it).
- A small lantern follows the scroll along the header, the red ribbon keeps moving, and the New Year countdown rolls up.
- Dishes arrive one after another, a gold coin flies to the cart, and buttons respond to a press.
- All of it is off for visitors who ask their device for less motion.

### Added (menu search, contact and home page)
- A search box on the menu. It finds dishes by name or description in English, Chinese, Spanish and French.
- A Contact section with the phone number, address, directions and chat. Every Contact link goes there.
- The home page shows four guest favorites to add to the cart, today's hours, the address and the phone number.

### Fixed (phones and tablets)
- Tablets had no page links at all. Phones and tablets now have a menu button with the links and languages.
- The phone header is one row, and slides away while scrolling down.
- The chat button sits in the bottom bar on phones, so it no longer covers text and buttons.
- The zodiac cards fit on phones. Tapping a sign shows its years and meaning.
- Prices on the Popular cards come from the menu, so a price changes in one place.

### Changed (opening hours)
- The opening hours are in one place, `js/hours.js`. They used to be repeated in about ten.
- The hours table shows times the local way in Chinese, Spanish and French.
- The open or closed sign says "opens tomorrow" when that is the next opening, and handles closing after midnight.
- If there is a mistake in the hours file, the site asks guests to call instead of showing wrong hours.
- The chat assistant reads the hours from the website. This needs the new `backend/chat-worker.js` in Cloudflare.
- The chat assistant has more room to answer, so replies are not cut short or left empty.

### Added (glass look)
- Frosted-glass cards, header, buttons, cart and chat, with lanterns, coins and envelopes drifting behind them.
- Light that follows the mouse, or the scroll on phones. Small cards tilt, and cards rise and shine as they come into view.
- A lighter version for slow devices, chosen by measuring how smoothly the page draws. Settings for reduced motion, reduced transparency and high contrast are respected.
- Chinese, Spanish and French for the text that was only in English: the home page, Popular cards, order steps, payment options, chat, zodiac and fortunes.

### Fixed (glass update)
- The Lunar New Year countdown moves on to the next year. It would have stopped working on February 6, 2027.
- The falling envelopes are no longer cut off at the sides.
- The three cards on the About page sit in one row.

### Fixed (menu and cart)
- Each Popular card jumps to its dish on the menu and highlights it.
- The header stays at the top while you scroll, so the cart is always in view. On phones, the bottom bar shows the cart and its total.
- You can choose the size (pint or quart, small or large) of (+) items in the cart, and the price follows.
- Each + button shows how many of that dish are in the cart.
- The chat button no longer covers the + buttons.
- An empty cart has a button to the menu.

### Fixed (ordering)
- The button that opens the ordering page works. It was blocked, so customers could not finish an order.
- The cart is kept when you change pages.
- A combination platter and the regular dish of the same name keep their own prices in the cart.
- "Create account" opens the sign-up form. It used to open the login page.
- Items marked (+) are described correctly: they come in two sizes. The site used to say the price included rice.
- After closing on Sunday, the site says it opens Tuesday.
- The menu and cart load even when the browser blocks saved data.
- The lanterns hold still for visitors whose devices ask for reduced motion.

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
