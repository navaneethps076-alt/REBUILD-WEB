# TourHuts

Open `index.html` directly in a modern browser. No build step or framework is needed. Google Fonts, Unsplash images and GSAP load from their CDNs, so those features need an internet connection.

## Customise

- **Colours:** edit the CSS variables at the top of `css/style.css` (`--green`, `--bg`, `--text`).
- **Copy:** update the headings, descriptions and package details in `index.html`.
- **Images:** replace the Unsplash URLs in `index.html` and the hero background URL in `css/style.css`. For local files, put images in `assets/` and use paths such as `assets/munnar.jpg`.
- **Callback form:** set `FORM_ENDPOINT` at the top of `js/main.js` to a Formspree endpoint, Google Apps Script web app, or backend that accepts JSON POST requests. The contact enquiry form currently displays an on-page confirmation and does not send data.

Prices and contact details are sample content; replace them with current business information before publishing.
