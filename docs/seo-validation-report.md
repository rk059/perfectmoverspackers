# SEO and implementation validation report

Implementation report, tested 17 October 2026. Run `node scripts/validate-site.js` after making content or URL changes and refresh this report before release.

## Included

- Static homepage, six distinct service pages, services directory, about, contact, FAQ, six original guides and guide index.
- Page-specific titles, descriptions, H1s and absolute self-canonical URLs for intended indexable pages.
- Production-domain sitemap containing intended public pages; privacy draft and 404 are excluded.
- Crawlable robots rules and a configured production sitemap location.
- MovingCompany JSON-LD on the home page without fabricated ratings or hours; Article JSON-LD on guides.
- Shared responsive CSS, keyboard skip links, visible focus and reduced-motion handling.
- Client-side validation without claiming the unconfigured form has submitted successfully.
- Conversion-event dataLayer hooks on phone and WhatsApp clicks; no analytics vendor script is enabled.

## Pending before public launch

- Connect and test a secure quote form endpoint; until then use phone or WhatsApp.
- Verify the supplied phone and WhatsApp account, public address appropriateness, service scope and all details listed in `business-information-required.md`.
- Owner and legal review of `privacy.html`.
- Replace or approve temporary Unsplash imagery. Images are illustrative, not company photos.
- Deploy to the configured domain/host, confirm HTTPS and redirects, and verify that 404 responses return HTTP 404.
- Run Lighthouse/PageSpeed against the deployed site. No lab score or field Core Web Vitals are claimed.
- Validate structured data with Google's current tools and inspect indexing in Search Console after launch.
- Confirm Gajuwaka/Pedagantyada address interpretation and suitability before using it in a Google Business Profile or map listing.

## Current test evidence

- `node scripts/validate-site.js`: PASS. Checked 20 HTML files, 356 internal links, 18 sitemap URLs and 18 unique indexable page titles; verified one H1 per page, unique descriptions, one viewport tag, image alt attributes, local asset/link targets, embedded JSON-LD syntax, sitemap targets and robots sitemap location.
- `node --check assets/js/config.js`, `node --check assets/js/main.js`, `node --check scripts/validate-site.js`: PASS.
- Browser sweep at `http://localhost:8000`: all 20 page files returned HTTP 200 locally, each had one H1, and there were no page-level JavaScript exceptions. Breadcrumb JSON-LD was present on pages with breadcrumbs and had sequential positions.
- Responsive browser checks at effective widths 320, 375, 767, 1023 and 1440 CSS pixels: no horizontal overflow. The mobile navigation opened and updated `aria-expanded` correctly.
- Contact form browser check: empty required fields were invalid; a complete test form was valid; with the endpoint blank, submission displayed the explicit not-sent message and no success claim. No console errors remained.
- All nine distinct Unsplash image URLs used by the site loaded in the browser during the check. The assets remain illustrative stock photos, not business photos.
- The homepage and a mobile service-page layout were visually inspected in the browser.

## Not tested or production-dependent

- Lighthouse/PageSpeed was not run. No performance score or field Core Web Vitals are claimed.
- HTTPS, DNS, `www` redirects and host-specific 404 status behavior require deployment. `.htaccess` provides Apache rules; verify or configure equivalent behavior on the selected host.
- The quote endpoint is not configured, so real delivery, spam protection, storage and post-submit event behavior are not tested.
- Google Rich Results Test, Search Console indexing, Google Business Profile verification and real-user analytics are not performed.