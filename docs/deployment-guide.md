# Deployment guide

## Hosting and domain

This is a static site with no build process. Deploy the project root, preserving relative asset paths and the supplied logo kit. Configure the hosting account for `perfectmoverspackers.in` and `www.perfectmoverspackers.in`; the preferred canonical hostname is the apex domain `https://perfectmoverspackers.in`.

1. Select a static host that supports custom domains, automatic HTTPS, 404-page configuration and secure form handling or a same-origin serverless endpoint.
2. Add the apex and `www` domain names in the host dashboard, then configure DNS records exactly as the provider documents. Do not guess A, AAAA or CNAME values.
3. Enable TLS/HTTPS and wait for the certificate to become active.
4. Configure HTTP-to-HTTPS and `www`-to-apex permanent redirects. The supplied `.htaccess` does this for compatible Apache hosting. On another host, reproduce the redirect and 404 behavior in that provider's configuration.
5. Set `404.html` as the host's actual not-found document so unknown URLs return HTTP 404 rather than a 200 response.
6. Test redirects, canonical URLs, image/CSS/JS loading and the sitemap on the live host before submitting it to Search Console.

The sitemap and robots file already use the confirmed production domain. They must only be submitted after the domain resolves to this website over HTTPS.

## Quote form

The static quote form validates fields in the browser and deliberately does not show a false success. It remains unconnected until `formEndpoint` is set in `assets/js/config.js`. Configure a reputable form processor or same-origin API to accept a JSON POST, validate all data server-side, rate-limit spam, protect stored information and return a non-2xx response on failure. Test success, validation, network errors, spam handling and delivery to the intended business contact. Do not place secrets in client JavaScript.

Until the endpoint is live, direct phone and WhatsApp links are the working enquiry channels. Update the privacy notice to identify the actual form provider, data use, access and retention before enabling the endpoint.

## Images and performance

Current moving photos are temporary illustrative image URLs served from Unsplash and do not depict the business. Confirm image licensing/terms for the intended use, replace with approved business photos when supplied, and optimise local assets to responsive WebP/AVIF with intrinsic dimensions. Avoid implying stock photos show company vehicles, staff or facilities.

Run Lighthouse or PageSpeed Insights against the deployed URL and record the actual lab results separately from real-user field Core Web Vitals. No performance score has been claimed by this project.

## Search and analytics

Verify the domain in Search Console, submit `https://perfectmoverspackers.in/sitemap.xml`, and monitor canonical selection and index coverage. Add Analytics only if chosen by the owner: configure the real measurement ID, review privacy/consent requirements and update the privacy notice first. Conversion event hooks are present for phone/WhatsApp clicks and successful configured form submissions; they do not transmit analytics until an analytics tag is deliberately integrated.