# Asset sources

The portfolio owner supplied the original portraits, fashion photographs and résumé. Supporting visuals are stored locally with the site. Captions do not identify an unverified workplace, client or location.

| Site asset | Source | Use and treatment |
| --- | --- | --- |
| `assets/portrait.jpeg` | `Gemini_Generated_Image.jpeg` | Owner-supplied seated portrait, unchanged |
| `assets/full-portrait.jpeg` | `Gemini_Generated_Image (1).jpeg` | Original owner-supplied dark-background portrait, retained unchanged |
| `assets/full-portrait-clean.webp` | Edited from `Gemini_Generated_Image (1).jpeg` | Displayed portrait; small lower-right Gemini mark removed with the built-in image editor, then encoded as WebP. The generative edit can introduce minor texture changes beyond the removed mark. |
| `assets/showroom.jpeg` | `denim.jpeg` | Owner-supplied showroom photograph, retained unchanged in the repository |
| `assets/moodboard.jpeg` | `denim2.jpeg` | Owner-supplied fashion collage photograph, unchanged; framed tightly within its static panel using CSS |
| `assets/denim-inspection.webp` | Generated with the built-in image tool | Conceptual close-up of hands inspecting denim stitching. This is an illustrative product-quality visual, not a documentary photograph of the owner’s workplace. |
| `assets/ertugrul-kilic-cv.pdf` | `ERTUGRUL_KILIC_RESUME_.pdf` | Original downloadable résumé, unchanged |

`assets/favicon.svg` is an original, code-drawn EK monogram created for this website. It contains no external fonts or other external resources.

## Image direction

- Portrait edit: remove only the small gray four-point mark in the lower-right black background; preserve the person’s identity, pose, clothes, lighting and framing.
- Denim inspection: natural documentary-style close-up of anatomically plausible hands inspecting the pocket and seam stitching of an indigo denim garment, with detailed twill, soft daylight and a neutral workbench; no face, branding or text.

## Brand logos

The portfolio owner supplied the list of 25 brands whose collections they helped produce across current and previous roles. The marks identify that production experience; individual brands are not assigned to an employer beyond the résumé’s documented role descriptions.

These are genuine brand assets from official websites, CDN resources, corporate press libraries or the brand’s official operator or authorized distributor. They are hosted locally. SVG shapes are preserved, scripts and external references are excluded, and dimensions or monochrome presentation are normalized for the strip. PAIGE’s official BIMI mark was converted from white on a black field to black on transparent; its letter outlines are unchanged.

| Brand | Local asset | Official source |
| --- | --- | --- |
| FRAME | `assets/brands/frame.svg` | https://frame-store.com/ |
| PAIGE | `assets/brands/paige.svg` | https://paige.com/ |
| Polo Ralph Lauren | `assets/brands/polo-ralph-lauren.png` | https://corporate.ralphlauren.com/logos |
| RE/DONE | `assets/brands/redone.svg` | https://shopredone.com/ |
| Good American | `assets/brands/good-american.svg` | https://www.goodamerican.com/ |
| ANINE BING | `assets/brands/anine-bing.png` | https://www.aninebing.com/ |
| Joe's Jeans | `assets/brands/joes-jeans.png` | https://www.joesjeans.com/ |
| Favorite Daughter | `assets/brands/favorite-daughter.svg` | https://shopfavoritedaughter.com/ |
| 7 For All Mankind | `assets/brands/7-for-all-mankind.svg` | https://7forallmankind.com/ |
| Jenni Kayne | `assets/brands/jenni-kayne.png` | https://www.jennikayne.com/ |
| Quince | `assets/brands/quince.svg` | https://www.quince.com/ |
| Johnny Was | `assets/brands/johnny-was.svg` | https://www.johnnywas.com/ |
| Lucchese | `assets/brands/lucchese.svg` | https://www.lucchese.com/ |
| Boot Barn | `assets/brands/boot-barn.png` | https://www.bootbarn.com/ |
| Scotch & Soda | `assets/brands/scotch-soda.svg` | https://www.scotchandsoda.com/ |
| GARDEUR | `assets/brands/gardeur.svg` | https://gardeur.com/ |
| Lacoste | `assets/brands/lacoste.svg` | https://www.lacoste.com.tr/ |
| camel active | `assets/brands/camel-active.svg` | https://bueltel.com/en/brands/camel-active |
| ARMEDANGELS | `assets/brands/armedangels.svg` | https://www.armedangels.com/ |
| Versace | `assets/brands/versace.svg` | https://www.versace.com/tr/en/ |
| Just Cavalli | `assets/brands/just-cavalli.png` | https://justcavalliwatches.com/ |
| Max Mara | `assets/brands/max-mara.svg` | https://www.maxmara.com/.resources/maxmara-magnolia-module/themes/maxmara-theme/202611231313-047/dist/images/logo-black.svg |
| Peuterey | `assets/brands/peuterey.svg` | https://www.peuterey.com/tr/ |
| C.P. Company | `assets/brands/cp-company.svg` | https://www.cpcompany.com/en-us/ |
| Armani | `assets/brands/armani.svg` | https://www.armani.com/en/ |

Just Cavalli’s authentic wordmark comes from its authorized watch distributor; the portfolio link opens the fashion brand’s official Just Cavalli page on robertocavalli.com. Armani uses the general ARMANI wordmark from the main official website.

Exact original asset URLs and source notes are stored in `assets/brands/sources.json`. Logos remain the property of their respective owners.
