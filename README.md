# Perfect Movers and Packers website

Static, multi-page website for moving and packing enquiries in Visakhapatnam. It uses HTML, shared CSS and lightweight vanilla JavaScript; there are no package dependencies or build step.

## Run locally

From the project directory, run one of these commands in PowerShell:

```powershell
py -m http.server 8000
# or
python -m http.server 8000
```

Open `http://localhost:8000/`. Stop the server with `Ctrl+C`.

## Before launch

Review [the required business information](docs/business-information-required.md), connect a secure quote-form endpoint, and complete the [deployment guide](docs/deployment-guide.md). The site uses the supplied domain `https://perfectmoverspackers.in` as its canonical domain. The sitemap is production-domain-specific and must only be submitted after DNS and HTTPS are working.

The current form deliberately does not claim successful submission. Until `formEndpoint` in `assets/js/config.js` points to a tested endpoint, enquiries should be made by phone or WhatsApp. Never put an endpoint secret or API key in browser JavaScript.

## Project map

- `index.html`, service pages, `about.html`, `contact.html`, `faq.html`: crawlable public pages.
- `blog/`: six original moving guides and their index.
- `assets/css/styles.css`: shared responsive design tokens and components.
- `assets/js/config.js`: verified business values and launch integration placeholders.
- `assets/js/main.js`: mobile navigation, contact links, conversion hooks and quote-form behavior.
- `docs/`: keyword strategy, local SEO, business verification, deployment and validation notes.
- `scripts/validate-site.js`: dependency-free local metadata, internal link, image and sitemap audit.

Remote photographs are temporary illustrative stock imagery served by Unsplash. They do not depict the company's staff, vehicles, work or facilities. Replace them with approved business photographs when available.

## Validate

```powershell
node scripts/validate-site.js
node --check assets/js/config.js
node --check assets/js/main.js
```

Read [the validation report](docs/seo-validation-report.md) for checks that still require a deployed domain or external service.