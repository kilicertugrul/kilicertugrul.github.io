# Ertuğrul Kılıç — International Business & Executive Portfolio

A bilingual professional portfolio for international account management, trade, denim and apparel, and supply chain experience.

**Website:** https://kilicertugrul.github.io/

## Structure

- **index.html** — accessible page content, English/Turkish copy, metadata and structured data.
- **styles.css** — responsive visual design, mobile layouts, reduced-motion support and print styling.
- **script.js** — language preference, mobile navigation, nested accessible profile/expertise tabs, section deep links, an accessible brand marquee, reliable page-top navigation, initial scroll positioning, active navigation and email copying.
- **assets/** — supplied photographs, an edited portrait, a generated denim inspection visual, 25 official brand logos, the original English CV and the EK favicon.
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

Professional information follows the supplied résumé and the owner's clarification that the $35M annual production portfolio, 1M+ annual units and 15 merchandisers describe the brands and teams currently under his management. The 15-person team spans two client groups. The metrics labels and shared note make the current scope explicit in English and Turkish; U.S. and European market experience is separately identified as career-wide experience. Historic brand experience is attributed to the DENIMVILLAGE role.

## Search visibility and SEO

- The homepage has an English search title and description oriented to Türkiye garment production, apparel sourcing coordination, fabric and trim requirements, supply chains and strategic account management. JavaScript updates these labels for the Turkish interface; the initial HTML defaults to English.
- The existing portfolio design, CSS, photography, menu, CV and all 25 logo links are unchanged. Only two relevant, human-readable profile/expertise paragraphs have been clarified in both languages. This is a personal professional portfolio, not a declared factory, fabric manufacturer or trims supplier.
- JSON-LD uses `WebSite`, `ProfilePage` and `Person` with real professional specialties, geographic context and existing public LinkedIn/GitHub identities. Do not add fake company, review, product, local-business or job-posting schema.
- `robots.txt` permits crawling and points to `sitemap.xml`. Update the sitemap's `lastmod` only after meaningful content or structured-data changes, not simply to simulate freshness.
- Google's `meta keywords` tag does not influence indexing or ranking. Avoid invisible keyword text, doorway pages and keyword stuffing; create genuine new content only where it can be helpful to readers.
- Google indexing and ranking are not guaranteed. To measure progress, verify this URL-prefix property in Google Search Console, submit `https://kilicertugrul.github.io/sitemap.xml`, request inspection of the canonical homepage and monitor Search Performance by query and country. Search Console requires account-owner verification; no search console account or verification token is stored here.

## Interaction and accessibility

- Mobile menu: toggle, choose a section, or press Escape.
- The professional workspace has four views: Profile & expertise, Career, Education & skills, and Perspective. Each view uses the same section so the opening page remains compact.
- Outer horizontal tabs use Left/Right, Home and End. The nested expertise tabs use Up/Down, Home and End.
- Profile, career, credentials and perspective deep links open their matching panel before scrolling. Selecting an outer tab updates the fragment without moving the viewport.
- The brand strip scrolls continuously at twice its original travel speed. The cycle duration adjusts for the number of logos (25 logos: approximately 65.79 seconds, versus the original 19 logos in 100 seconds). Hover pauses it and reveals the brand name; moving the pointer away resumes automatically, including after a logo click. A separate Pause/Resume control remains available for an explicit manual pause.
- Double-click a logo in the moving strip to open its official website in a new tab. Touch and pen users open links with one tap; the strip holds still between pointer-down and activation. All activations use native links, including the visual duplicate, without a JavaScript popup or double-tap requirement. Enter and assistive-technology activation remain native. Mouse focus never leaves the strip stuck in a paused state.
- View all brands expands a native disclosure below the strip with all 25 logos and names. The responsive grid uses standard single-click / single-tap links and remains usable without JavaScript. Collapsing it restores the compact layout.
- Keyboard logo browsing and reduced-motion mode use a stationary horizontally scrollable strip with no duplicate focus targets. Logo links support Left/Right, Home and End.
- Logo source information is stored in assets/brands/sources.json and ASSETS.md.
- The three “A Closer Look” panels live under Perspective and are static figures with permanent captions. They do not open an image viewer.
- The header brand and footer home links return to the actual page top and clear the fragment while retaining language parameters.
- New visits, reloads and restored pages with an empty fragment or #top start at the top; valid section links remain usable. Pending initial scroll adjustments stop after user interaction.
- Earlier experience and additional certifications use native disclosure controls.
- Main content remains readable without JavaScript.
- Reduced-motion preferences disable smooth scrolling and decorative transitions.

Email and telephone links open the visitor's own apps. No messages are sent automatically. The site does not use analytics, tracking cookies, a database or a contact-form service. Google Fonts is used for typography, with local system-font fallbacks.
