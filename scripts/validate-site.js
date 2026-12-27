const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const domain = "https://perfectmoverspackers.in";
const errors = [];
const warnings = [];
const htmlFiles = [];

function collectHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(fullPath);
    else if (entry.name.endsWith(".html")) htmlFiles.push(fullPath);
  }
}

function projectPathFromUrl(urlPath) {
  const cleanPath = decodeURIComponent(urlPath).replace(/^\/+/, "");
  if (!cleanPath || cleanPath.endsWith("/")) return path.join(root, cleanPath, "index.html");
  return path.join(root, cleanPath);
}

collectHtml(root);
const indexableMetadata = new Map();
const indexableDescriptions = new Map();
const indexableCanonicals = new Set();
let internalLinks = 0;
let imageCount = 0;

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, "utf8");
  const relative = path.relative(root, file).replaceAll(path.sep, "/");
  const title = source.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const description = source.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim();
  const canonical = source.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const h1s = [...source.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const viewportCount = [...source.matchAll(/<meta\s+name="viewport"/gi)].length;
  if (!/<html\b[^>]*lang="en-IN"/i.test(source)) errors.push(`${relative}: missing en-IN language declaration`);
  if (viewportCount !== 1) errors.push(`${relative}: expected one viewport tag, found ${viewportCount}`);
  if (!title) errors.push(`${relative}: missing title`);
  if (!description) errors.push(`${relative}: missing meta description`);
  if (h1s.length !== 1) errors.push(`${relative}: expected one H1, found ${h1s.length}`);

  const noindex = /<meta\s+name="robots"\s+content="noindex/i.test(source);
  if (!noindex) {
    if (!canonical?.startsWith(domain)) errors.push(`${relative}: missing absolute production canonical`);
    if (canonical) {
      indexableCanonicals.add(canonical);
      const canonicalUrl = new URL(canonical);
      const expected = relative === "index.html" ? `${domain}/` : relative === "blog/index.html" ? `${domain}/blog/` : `${domain}/${relative}`;
      if (canonicalUrl.href !== expected) errors.push(`${relative}: canonical ${canonical} does not match ${expected}`);
    }
    if (title && description) {
      if (indexableMetadata.has(title)) errors.push(`${relative}: duplicate title with ${indexableMetadata.get(title)}`);
      else indexableMetadata.set(title, relative);
      if (indexableDescriptions.has(description)) errors.push(`${relative}: duplicate description with ${indexableDescriptions.get(description)}`);
      else indexableDescriptions.set(description, relative);
    }
  }

  for (const [, attributes] of source.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt\s*=/i.test(attributes)) errors.push(`${relative}: image is missing alt text`);
  }

  for (const [, rawHref] of source.matchAll(/\bhref="([^"]+)"/gi)) {
    const href = rawHref.replaceAll("&amp;", "&");
    if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:|sms:|javascript:)/i.test(href)) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(href.split(/[?#]/)[0]));
    internalLinks++;
    if (!fs.existsSync(target)) errors.push(`${relative}: broken internal link ${href}`);
  }
  for (const [, rawSrc] of source.matchAll(/\bsrc="([^"]+)"/gi)) {
    const src = rawSrc.replaceAll("&amp;", "&");
    if (/^(https?:|data:)/i.test(src)) {
      if (src.startsWith("https://images.unsplash.com/")) imageCount++;
      continue;
    }
    const target = path.resolve(path.dirname(file), decodeURIComponent(src.split(/[?#]/)[0]));
    if (!fs.existsSync(target)) errors.push(`${relative}: missing local asset ${src}`);
  }
  for (const match of source.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); }
    catch { errors.push(`${relative}: invalid JSON-LD`); }
  }
}

const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!sitemapUrls.length) errors.push("sitemap.xml: no URLs found");
for (const url of sitemapUrls) {
  if (!url.startsWith(domain)) {
    errors.push(`sitemap.xml: URL is outside production domain: ${url}`);
    continue;
  }
  const target = projectPathFromUrl(new URL(url).pathname);
  if (!fs.existsSync(target)) errors.push(`sitemap.xml: URL has no matching file: ${url}`);
  const source = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : "";
  if (/<meta\s+name="robots"\s+content="noindex/i.test(source)) errors.push(`sitemap.xml: noindex page included: ${url}`);
}
for (const canonical of indexableCanonicals) {
  if (!sitemapUrls.includes(canonical)) errors.push(`sitemap.xml: canonical URL is missing: ${canonical}`);
}

if (!/Sitemap:\s+https:\/\/perfectmoverspackers\.in\/sitemap\.xml/i.test(fs.readFileSync(path.join(root, "robots.txt"), "utf8"))) {
  errors.push("robots.txt: sitemap location missing or incorrect");
}
if (fs.readFileSync(path.join(root, "assets/js/config.js"), "utf8").includes('formEndpoint: ""')) {
  warnings.push("Quote form endpoint is not configured; direct phone and WhatsApp remain the active enquiry channels.");
}
if (imageCount) warnings.push(`${imageCount} Unsplash image reference(s) are temporary illustrative stock assets; verify and replace/approve before launch.`);

console.log(`Checked ${htmlFiles.length} HTML files, ${internalLinks} internal links, ${sitemapUrls.length} sitemap URLs and ${indexableMetadata.size} indexable page titles.`);
for (const warning of warnings) console.log(`WARNING: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`ERROR: ${error}`);
  process.exitCode = 1;
} else {
  console.log("PASS: local structure, metadata, internal paths, JSON-LD syntax, sitemap targets and robots sitemap location.");
}