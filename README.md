# Jai Hari Foundation website

The official website of **Jai Hari Foundation** and the children's home it runs, **Muktai Vasti Graha** (मुक्ताई वसतिगृह) at Pingori, Purandar, in Pune district, Maharashtra.

The home gives children of single parents and from financially struggling families free education, food, a place to live and care, whatever their caste or religion.

**Live site: [jaiharifoundation.org](https://jaiharifoundation.org)**

<p align="center">
  <img src="docs/screenshots/desktop-en.jpg" alt="Jai Hari Foundation home page on desktop, in English" width="68%">
  &nbsp;
  <img src="docs/screenshots/mobile-mr.jpg" alt="The same page on a phone, switched to Marathi" width="24%">
</p>

## Features

- **Bilingual, English and Marathi.** A small EN / मराठी toggle in the header switches the whole page instantly, with no reload. The choice is remembered for the next visit, and a phone set to Marathi opens the site in Marathi.
- **Works without JavaScript.** English is written straight into the HTML, so the page reads fine with scripts off and search engines index real content. Marathi is layered on top by a small script.
- **Mobile first.** Designed for phones first, since most people will open it on a phone, then scaled up for desktop.
- **Fast and lightweight.** No framework, no build step and no third party scripts. Plain HTML, CSS and about 340 lines of JavaScript.
- **Accessible.** Skip link, semantic landmarks, a menu that closes with Escape and reports `aria-expanded`, `aria-pressed` language buttons, alt text in both languages and colour contrast checked against WCAG AA.
- **One long page** with sections for About, Our home, Admissions, Gallery, News, How to help, Transparency (registration numbers) and Contact.
- **Real content.** Photos and videos of daily life at the home, and Marathi wording taken from the foundation's own pamphlet and visiting card.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Hand written CSS with design tokens (custom properties), no preprocessor |
| Scripts | Vanilla JavaScript, no dependencies |
| Fonts | [Eczar](https://fonts.google.com/specimen/Eczar), [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) and [Mukta](https://fonts.google.com/specimen/Mukta) (Devanagari) from Google Fonts |
| Icons | Inline SVG sprite in a Lucide-like line style |
| Hosting | GitHub Pages with a custom domain and enforced HTTPS |

The look is warm and earthy: maroon `#7A2E2E`, marigold `#E8A33D` and leaf green `#5E7A3A` on cream paper `#FFFBF3`.

## Project structure

```
.
├── index.html          # The whole site, English content inline
├── css/
│   ├── tokens.css      # Colours, type scale, spacing (design tokens)
│   ├── base.css        # Reset and base element styles
│   └── styles.css      # Layout and section styles
├── js/
│   ├── i18n.js         # Marathi strings and the language toggle
│   └── main.js         # Mobile menu, footer year, small helpers
├── assets/
│   ├── brand/          # Logo and favicons
│   ├── photos/         # Photos of the home and events
│   └── video/          # Short videos and their poster images
├── docs/screenshots/   # Images used in this README
├── CNAME               # Custom domain for GitHub Pages
└── .nojekyll           # Serve files as they are, skip Jekyll
```

### How the language toggle works

Every translatable element carries a key, for example `<h1 data-i18n="hero.title">`. Attributes use `data-i18n-attr="aria-label:brand.aria"`. `js/i18n.js` holds a dictionary of Marathi strings under those keys. Switching to Marathi swaps the text, updates `<html lang>`, the page title and meta description, and saves the choice in `localStorage`. Switching back restores the original English from the HTML.

To add a new line of text, write the English in `index.html` with a new `data-i18n` key, then add the Marathi under the same key in `js/i18n.js`.

## Deployment

The site is deployed by **GitHub Pages** straight from the `main` branch, root folder. There is no CI pipeline: every push to `main` goes live within a minute or two.

- The `CNAME` file tells Pages to serve the site at `jaiharifoundation.org`.
- The domain is registered with Hostinger. Its DNS has the four GitHub Pages `A` records on the apex domain and a `www` `CNAME` pointing to `sss-soham.github.io`.
- HTTPS is issued by GitHub Pages and enforced.

## Credits

- Designed and built by **Soham** ([@sss-soham](https://github.com/sss-soham)).
- Content, photos and videos courtesy of Jai Hari Foundation and Muktai Vasti Graha.
- Fonts by their designers, via Google Fonts under the SIL Open Font License.

## Copyright

© 2026 Jai Hari Foundation and Soham ([@sss-soham](https://github.com/sss-soham)). **All rights reserved.**

This repository is public only so the website can be hosted and viewed. It is **not open source**. The code, design, text, logo, photos and videos may not be copied, cloned for reuse, modified, redistributed or used for another website, in whole or in part, without written permission. The photos and videos show the children of the home and must never be reused.

For permission, write to jaiharifoundation@gmail.com. See [LICENSE](LICENSE).
