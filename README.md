# Ertuğrul Kılıç — International Business & Executive Portfolio

A bilingual professional portfolio for international account management, trade, denim and apparel, and supply chain experience.

**Website:** https://kilicertugrul.github.io/

## Structure

- **index.html** — accessible page content, English/Turkish copy, metadata and structured data.
- **styles.css** — responsive visual design, mobile layouts, reduced-motion support and print styling.
- **script.js** — language preference, mobile navigation, keyboard-accessible expertise tabs, reliable page-top navigation, initial scroll positioning, active navigation and email copying.
- **assets/** — supplied photographs, an edited portrait, a generated denim inspection visual, the original English CV and the EK favicon.
- **ASSETS.md** — photograph and document provenance.
- **robots.txt** and **sitemap.xml** — crawler discovery.
- **.nojekyll** — serves the static site directly through GitHub Pages.

## Publishing

This project uses plain HTML, CSS and JavaScript, without a framework or build step. GitHub Pages serves the repository root on the main branch. Commit changes to that branch to update the existing site.

## Editing content

English content is present in the HTML for readers and search engines. Translated elements have matching data-en and data-tr attributes; keep those attributes in sync with the visible English text. Apply these attributes only to text elements, not wrappers that contain nested markup.

The site opens in English unless a visitor has selected another language or follows a ?lang=tr link. The language preference is stored locally in that visitor's browser.

Job titles and certificate names retain the wording in the supplied English résumé. Career descriptions, navigation, dates, labels and image descriptions are available in both languages.

## Updating photos and the CV

Replace files in assets/ and keep their paths unchanged, or update every matching reference in index.html. The CV is available at assets/ertugrul-kilic-cv.pdf; the same file is linked from the header, profile, career and contact sections.

Photography is stored locally with this site. The owner supplied the portraits, moodboard and showroom photographs. The denim inspection image is AI-generated conceptual imagery. Captions do not identify unverified workplaces, clients or locations. See ASSETS.md.

## Content basis

Professional information follows the supplied résumé. The $35M figure refers to annual production portfolio scope. The 15-person figure describes merchandisers across two client groups. Historic brand experience is attributed to the DENIMVILLAGE role.

## Interaction and accessibility

- Mobile menu: toggle, choose a section, or press Escape.
- Expertise tabs: click a tab or use the arrow keys, Home and End.
- The three “A Closer Look” panels are static figures with permanent captions. They do not open an image viewer.
- The header brand and footer home links return to the actual page top and clear the fragment while retaining language parameters.
- New visits, reloads and restored pages with an empty fragment or #top start at the top; valid section links remain usable. Pending initial scroll adjustments stop after user interaction.
- Earlier experience and additional certifications use native disclosure controls.
- Main content remains readable without JavaScript.
- Reduced-motion preferences disable smooth scrolling and decorative transitions.

Email and telephone links open the visitor's own apps. No messages are sent automatically. The site does not use analytics, tracking cookies, a database or a contact-form service. Google Fonts is used for typography, with local system-font fallbacks.
