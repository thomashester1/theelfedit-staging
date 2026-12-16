# The Elf Edit — Christmas storefront V3

**This is the completed storefront preview, not a live retail business.**

## Run or host
Extract the ZIP. The `site/` directory is the entire static web root. It contains 19 HTML pages, CSS, JavaScript, catalogue JSON and optimized WebP/SVG assets. No build, package installation or API key is required. For a local browser preview, run `python3 -m http.server 8000` inside `site/` and open `http://localhost:8000/` in Chrome or Safari. The ChatGPT app may show HTML as text; use a real browser or deploy the web root. Do not upload the private handover files with the site.

For a shareable staging URL, deploy only `site/` to a static host (e.g. Cloudflare Pages or Netlify). Set no build command and the publish directory to `site/` if the root is the full handover; if uploading only the contents of `site/`, set the root itself. Keep the site's existing `noindex,nofollow` and `robots.txt` while it is a preview. Use access protection if desired; noindex is not privacy protection. No domain is registered or confirmed available.

## Functionality
- Homepage, shop, ten individual product pages, founder story, basket, demo checkout, FAQ, delivery, safety and privacy pages.
- Layered snow, moving garland, warm glow and animated fairy lights; pause control and reduced-motion support. All locally served; no video or third-party JavaScript required.
- Search, category filters, sort by price/name; complete product photographs or clearly identified concepts, never stretched to fill a card.
- Demo basket accepts the can only; example GBP prices and £3.49 illustrative postage. No real payment, personal data collection, order, or customer backend.
- Licci is the creative founder. Use first name only, no surname, age, school, location or identifiable photo. Adult owns/manages the shop.

## Launch checklist — do not skip
1. Check name/domain availability and rights for The Elf Edit, product marks and elf imagery. The existing physical can says Coke; obtain permission or revise to original branding before retail sale. Domain candidate: theelfedit.co.uk (not verified). No domain purchase made.
2. Product development: can physically printed successfully. V3 peppermint bar printed but text failed; revised blue/red/white/black concept not yet validated. The two sharing pouches have V3 rounded models; no physical success confirmed. All split wrappers require hidden mechanical click-fit joints with flush seam, no glue, and calibrated fit coupons; these are still engineering tasks, not finished files. Six other products are concepts awaiting full sculpted, AMS-friendly models. No false stock claims.
3. Obtain applicable UK product classification/safety advice, assess small parts and food-imitation risks, test and document as required, traceability, labeling and insurance. See current GOV.UK product safety and toy rules; a decorative description alone does not settle classification. No real sales until compliance review and product approval.
4. Establish adult business identity, contact/address, inventory, prices based on production costs, delivery, returns and privacy/consumer terms. All sample prices are provisional. Replace concept artwork with accurate photos of approved prints.
5. Implement actual commerce with adult-owned Shopify or equivalent (this static site is NOT a Shopify theme); preserve the design in a custom theme or integrate approved checkout. Verify server-side prices, inventory, shipping, payment security and order emails. Do not collect card information on this static site. Adult-managed Etsy/eBay listings are optional; no accounts/listings created.
6. SEO: pages have unique titles/descriptions and descriptive links. Keep demo noindex until publication is approved. On production, set canonical and absolute social URLs, remove noindex on approved catalogue pages, keep basket/checkout noindex, update robots.txt, replace the sample domain in sitemap-template.xml and rename to sitemap.xml. Submit to Google Search Console. Only add real Product offers and availability once supported; no fake reviews.
7. Test public URL on real mobile and desktop, confirm asset loads, navigation, storage, keyboard access, reduced motion, actual checkout and transaction emails before accepting payments.

## Development notes
`catalogue.json` and the `P` constant in `shop.js` are synchronized; keep both in sync for product changes, as well as static HTML. `christmas.js` handles motion and shop tools. `style.css` preserves V2 and overrides it with Christmas V3 styling. No external dependencies or fonts. Product pages are real distinct HTML documents, not routes in a single screenshot. QA used Chromium with inlined local assets and a simulated storage fixture because direct URL navigation is restricted in the testing environment. See TEST_REPORT.txt in the handover. No independent agent review or public hosting validation claimed.
