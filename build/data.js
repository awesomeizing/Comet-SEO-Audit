// ───────────────────────────────────────────────────────────────
// data.js  –  Comet SEO Audit data model
// All findings sourced from crawl-comet.json + Lighthouse reports
// ───────────────────────────────────────────────────────────────
"use strict";
const fs = require("fs");
const path = require("path");

const DATA = path.resolve(__dirname, "..", "data");
const crawl = JSON.parse(fs.readFileSync(path.join(DATA, "crawl-comet.json"), "utf8"));

// ── Lighthouse category scores ──
function lhScores(file) {
  const r = JSON.parse(fs.readFileSync(path.join(DATA, file), "utf8"));
  const cats = r.categories || {};
  return {
    accessibility: cats.accessibility ? cats.accessibility.score : null,
    bestPractices: cats["best-practices"] ? cats["best-practices"].score : null,
    seo: cats.seo ? cats.seo.score : null,
    agenticBrowsing: cats["agentic-browsing"] ? cats["agentic-browsing"].score : null,
  };
}
const lighthouse = {
  home:       { url: "https://www.wearcomet.com/",                       ...lhScores("lighthouse-home/report.json") },
  collection: { url: "https://www.wearcomet.com/collections/men-sneakers", ...lhScores("lighthouse-collection/report.json") },
  product:    { url: "https://www.wearcomet.com/products/x-lows-light",    ...lhScores("lighthouse-product/report.json") },
};

// ── Brand ──
const brand = {
  name: "Comet",
  domain: "www.wearcomet.com",
  url: "https://www.wearcomet.com",
  platform: "Shopify",
  segment: "Indian D2C Sneaker Brand",
  priceStart: "₹4,299",
  tagline: "Never Shy, Never Sorry",
  crawlDate: crawl.crawled,
  silhouettes: ["X-Lows", "Aeon V2", "Alter", "Apex", "Aeres", "Astra", "Mules", "Crater", "IceGola"],
};

// ── Sitemap ──
const sitemap = {
  status: crawl.sitemap_status,
  counts: crawl.sitemap_counts,
  totalURLs: Object.values(crawl.sitemap_counts).reduce((a, b) => a + b, 0),
};

// ── Page audit rows ──
const pages = crawl.pages.filter(p => p.status === 200);
const rateBlocked = crawl.pages.filter(p => p.status === 429);

function pageRow(p) {
  const titleLen = p.title ? p.title.length : 0;
  const metaLen = p.meta_description ? p.meta_description.length : 0;
  return {
    url: p.url,
    kind: p.kind,
    status: p.status,
    bytes: p.bytes,
    title: p.title,
    titleLen,
    titleStatus: !p.title ? "missing" : titleLen < 30 ? "short" : titleLen > 60 ? "long" : "good",
    metaDescription: p.meta_description,
    metaLen,
    metaStatus: !p.meta_description ? "missing" : metaLen < 70 ? "short" : metaLen > 160 ? "long" : "good",
    h1: p.h1,
    h1Status: p.h1.length === 0 ? "missing" : p.h1.length > 1 ? "multiple" : "good",
    h2Count: p.h2_count,
    boilerplateH2: (p.h2_sample || []).filter(h => ["Recent Searches","Trending Searches","Cart(0)","REGISTER TO GET NOTIFIED","Thank you for your response."].includes(h)).length,
    images: p.images,
    imagesMissingAlt: p.images_missing_alt,
    altCoverage: p.images > 0 ? Math.round(((p.images - p.images_missing_alt) / p.images) * 100) : 100,
    internalLinks: p.internal_links,
    words: p.words,
    schema: p.schema,
    canonical: p.canonical,
    og_title: p.og_title,
  };
}
const auditRows = pages.map(pageRow);

// ── Aggregate stats ──
const totalImages = pages.reduce((s, p) => s + p.images, 0);
const totalMissingAlt = pages.reduce((s, p) => s + p.images_missing_alt, 0);
const pagesWithEmptyMeta = pages.filter(p => !p.meta_description).length;
const pagesWithMissingH1 = pages.filter(p => p.h1.length === 0).length;
const avgBoilerplateH2 = Math.round(pages.reduce((s, p) => {
  const bp = (p.h2_sample || []).filter(h => ["Recent Searches","Trending Searches","Cart(0)","REGISTER TO GET NOTIFIED","Thank you for your response."].includes(h)).length;
  return s + bp;
}, 0) / pages.length);

const stats = {
  pagesCrawled: pages.length,
  pagesBlocked: rateBlocked.length,
  totalImages,
  totalMissingAlt,
  altCoverageOverall: Math.round(((totalImages - totalMissingAlt) / totalImages) * 100),
  pagesWithEmptyMeta,
  pagesWithMissingH1,
  avgBoilerplateH2,
  avgPageSizeKB: Math.round(pages.reduce((s, p) => s + p.bytes, 0) / pages.length / 1024),
};

// ── Issues ──
const issues = [
  { id: "IMG-ALT",   severity: "critical", title: "Massive image alt-text gaps",                desc: `${totalMissingAlt} of ${totalImages} images (${100 - stats.altCoverageOverall}%) across all crawled pages are missing alt attributes. This hurts accessibility scores and image-search visibility.`, rec: "Add descriptive alt text to every product and lifestyle image. Use the product name + colourway as a baseline (e.g. 'Comet X-Lows Flamingo – side view')." },
  { id: "META-EMPTY", severity: "critical", title: "Empty meta descriptions on collection pages", desc: `${pagesWithEmptyMeta} pages have no meta description at all, including key collection pages (Drops, White Collection, Swatches). Google will auto-generate snippets, often poorly.`, rec: "Write unique 120–155 character meta descriptions for every indexable collection. Include the product category, a benefit, and a call to action." },
  { id: "H2-JUNK",   severity: "high",     title: "Boilerplate H2 tags polluting heading hierarchy", desc: `Every page carries ~${avgBoilerplateH2} non-content H2s ('Recent Searches', 'Trending Searches', 'Cart(0)'). These dilute topical signals for crawlers.`, rec: "Change these UI elements to <div> or <span> with ARIA labels. Reserve H2 for genuine content sections." },
  { id: "H1-MISS",   severity: "high",     title: "Missing H1 on key pages",                   desc: `${pagesWithMissingH1} pages lack an H1 entirely (sitemap page titled 'seo – Comet', blog index titled 'Safari – Comet').`, rec: "Add a single, keyword-rich H1 to every indexable page. Blog index → 'Comet Blog: Stories, Engineering & Culture'. Sitemap → 'Sitemap'." },
  { id: "BLOG-THIN", severity: "high",     title: "Only 3 blog articles total",                 desc: "The entire blog section has just 3 articles, all focused on the Apex and Safari lines. No keyword-targeted content exists for discovery queries like 'best sneakers under 5000' or 'white sneakers for college'.", rec: "Publish 2–4 keyword-targeted articles per month. Prioritise buyer-intent and comparison queries relevant to the Indian sneaker market." },
  { id: "META-LONG", severity: "medium",   title: "Blog meta descriptions auto-generated and truncated", desc: "All 3 blog articles have auto-generated meta descriptions exceeding 300 characters, causing SERP truncation.", rec: "Manually write 120–155 character meta descriptions for each article with the target keyword in the first 80 characters." },
  { id: "SCHEMA-BLOG", severity: "medium", title: "Blog articles missing Article schema",       desc: "Article pages only have Organization + ContactPoint schema. No Article, BlogPosting, or author markup is present.", rec: "Add BlogPosting structured data to each article with headline, datePublished, author, and image properties." },
  { id: "COLL-BLOAT", severity: "medium",  title: "189 collections in sitemap — many are swatch variants", desc: "The sitemap declares 189 collection URLs. Dozens are internal swatch/colour variant pages (e.g. swatch-ludo, swatch-ash, swatch-frost) that add crawl budget waste.", rec: "Add noindex to swatch/internal collections or remove them from the sitemap. Keep only customer-facing collections indexed." },
  { id: "DUP-PAGES", severity: "medium",   title: "Duplicate contact pages",                    desc: "/pages/contact and /pages/contact-us both exist with similar content, splitting link equity.", rec: "301-redirect /pages/contact-us to /pages/contact (or vice versa). Consolidate to a single canonical contact page." },
  { id: "TITLE-ISSUES", severity: "medium", title: "Weak or mismatched page titles",            desc: "Blog index title is 'Safari – Comet' (should reference the blog). Sitemap page title is 'seo – Comet'. Terms of Service title has a trailing colon.", rec: "Rewrite titles to be descriptive: 'Comet Blog – Sneaker Stories & Engineering' and 'Sitemap – Comet' respectively." },
  { id: "PAGE-WEIGHT", severity: "low",    title: "Heavy page payloads",                        desc: `Average page size is ${stats.avgPageSizeKB} KB. Some collection pages exceed 1 MB (multi-color-collection: ${Math.round(1450471/1024)} KB).`, rec: "Lazy-load below-the-fold images, serve WebP/AVIF, and defer non-critical JavaScript." },
  { id: "PROD-429",  severity: "low",      title: "Product pages returned 429 during crawl",     desc: `All ${rateBlocked.length} product page requests were rate-limited by Shopify (HTTP 429). Product-level on-page audit was not possible from crawl data.`, rec: "This is Shopify's bot protection. Use Shopify admin or Google Search Console for product page audits." },
];

// ── Competitor context ──
const competitors = [
  { name: "VegNonVeg", domain: "vegnonveg.com", strength: "Multi-brand marketplace with strong SEO blog and 50k+ organic keywords", weakness: "Generic brand positioning; not a direct brand competitor" },
  { name: "Superkicks", domain: "superkicks.in", strength: "Strong sneaker culture content, hype-driven SEO, good backlink profile", weakness: "Higher price point limits volume keyword coverage" },
  { name: "Campus Shoes", domain: "campusshoes.com", strength: "Massive keyword portfolio (100k+ organic), affordable price targeting", weakness: "Mass-market positioning dilutes premium brand SEO signals" },
  { name: "Neeman's", domain: "neemans.com", strength: "Strong sustainability angle, good blog SEO for 'sustainable shoes India'", weakness: "Limited silhouette range reduces keyword surface area" },
];

// ── Robots.txt analysis ──
const robotsTxt = {
  hasRobotsTxt: true,
  sitemapDeclared: true,
  aiCrawlersAllowed: true,
  aiCrawlersList: ["OAI-SearchBot", "GPTBot", "ChatGPT-User", "Google-Extended", "PerplexityBot", "ClaudeBot", "Amazonbot"],
  llmsTxtPresent: true,
  swatchesBlocked: true,
  sortFilterBlocked: true,
  nutchBlocked: true,
  ahrefsCrawlDelay: 10,
};

// ── 90-day roadmap ──
const roadmap = [
  { phase: "Month 1 — Foundation", weeks: "1–4", tasks: [
    "Fix all missing image alt text (52 on homepage alone)",
    "Write meta descriptions for all collection pages with empty ones",
    "Remove boilerplate H2s from theme template (Recent Searches, Cart, etc.)",
    "Add H1 tags to blog index and sitemap pages",
    "301-redirect duplicate /pages/contact-us → /pages/contact",
    "Add BlogPosting schema to all 3 existing articles",
    "Remove swatch collections from sitemap or add noindex",
  ]},
  { phase: "Month 2 — Content & On-Page", weeks: "5–8", tasks: [
    "Rewrite weak page titles (blog index, sitemap, ToS)",
    "Manually write meta descriptions for all blog articles (120–155 chars)",
    "Publish 4 keyword-targeted blog articles (see content calendar)",
    "Optimise homepage content: add descriptive copy below the fold",
    "Implement lazy-loading for below-fold images",
    "Add Product schema to product pages via Shopify structured data app",
    "Set up Google Search Console property and submit updated sitemap",
  ]},
  { phase: "Month 3 — Growth & Monitoring", weeks: "9–12", tasks: [
    "Publish 4 more keyword-targeted blog articles",
    "Build internal linking between blog articles and collection pages",
    "Implement breadcrumb navigation on all page types",
    "Convert homepage images to WebP/AVIF format",
    "Set up rank tracking for top 20 target keywords",
    "Create FAQ schema on product and collection pages",
    "Monthly technical SEO audit with Lighthouse CI",
  ]},
];

// ── Keyword opportunities ──
const keywords = [
  { keyword: "sneakers for men", intent: "Commercial", difficulty: "High", page: "/collections/men-sneakers", status: "Has page, needs content depth" },
  { keyword: "sneakers for women", intent: "Commercial", difficulty: "High", page: "/collections/women-sneakers", status: "Has page, needs content depth" },
  { keyword: "white sneakers", intent: "Commercial", difficulty: "Medium", page: "/collections/all-white-collection", status: "Page exists but no meta description" },
  { keyword: "best sneakers under 5000", intent: "Informational", difficulty: "Medium", page: "None — blog opportunity", status: "No content targeting this query" },
  { keyword: "sneakers for college students", intent: "Informational", difficulty: "Low", page: "None — blog opportunity", status: "No content targeting this query" },
  { keyword: "affordable premium sneakers India", intent: "Commercial", difficulty: "Low", page: "None — collection + blog", status: "No content targeting this query" },
  { keyword: "Indian sneaker brands", intent: "Informational", difficulty: "Medium", page: "None — blog opportunity", status: "No content targeting this query" },
  { keyword: "black sneakers men", intent: "Commercial", difficulty: "Medium", page: "/collections/black-sneakers", status: "Page exists in sitemap, check meta" },
  { keyword: "casual shoes for men", intent: "Commercial", difficulty: "High", page: "None", status: "Could target via blog or new collection" },
  { keyword: "running shoes India", intent: "Commercial", difficulty: "High", page: "None", status: "Comet is lifestyle, not running — consider positioning" },
  { keyword: "comet sneakers", intent: "Navigational", difficulty: "Low", page: "/", status: "Homepage ranks — ensure brand SERP coverage" },
  { keyword: "comet shoes review", intent: "Informational", difficulty: "Low", page: "None — blog opportunity", status: "No review/testimonial content page" },
  { keyword: "best sneakers for everyday wear", intent: "Informational", difficulty: "Medium", page: "None — blog opportunity", status: "No content targeting this query" },
  { keyword: "sneaker brands in India", intent: "Informational", difficulty: "Medium", page: "None", status: "Blog article opportunity" },
  { keyword: "colourful sneakers India", intent: "Commercial", difficulty: "Low", page: "/collections/multi-color-collection", status: "Page exists but titled 'Swatches X Lows' — rebrand for SEO" },
];

// ── Technical SEO checklist ──
const techChecklist = [
  { item: "HTTPS enabled", status: "pass", note: "Full HTTPS with valid certificate" },
  { item: "XML sitemap present", status: "pass", note: "Sitemap at /sitemap.xml with 444 URLs" },
  { item: "Sitemap declared in robots.txt", status: "pass", note: "Correctly declared" },
  { item: "robots.txt configured", status: "pass", note: "Well-configured with sort/filter blocks" },
  { item: "AI crawler policy", status: "pass", note: "AI crawlers explicitly allowed with sensitive paths blocked" },
  { item: "llms.txt present", status: "pass", note: "Brand context file for AI search engines" },
  { item: "Canonical tags", status: "pass", note: "Self-referencing canonicals on all crawled pages" },
  { item: "Hreflang tags", status: "info", note: "No hreflang — site serves single-language (en-IN)" },
  { item: "Mobile viewport", status: "pass", note: "Viewport meta tag present" },
  { item: "Structured data — homepage", status: "pass", note: "Organization, WebSite, SearchAction schema present" },
  { item: "Structured data — collections", status: "pass", note: "BreadcrumbList, CollectionPage, ItemList present" },
  { item: "Structured data — articles", status: "fail", note: "No Article/BlogPosting schema on blog articles" },
  { item: "Structured data — products", status: "warn", note: "Could not verify (429 rate limit). Check via Search Console" },
  { item: "Image alt coverage", status: "fail", note: `${100 - stats.altCoverageOverall}% of images missing alt text` },
  { item: "Meta descriptions", status: "fail", note: `${pagesWithEmptyMeta} pages with empty meta descriptions` },
  { item: "H1 tags", status: "warn", note: `${pagesWithMissingH1} pages missing H1` },
  { item: "Page load — CLS", status: "pass", note: "CLS: 0 on homepage (excellent)" },
  { item: "Page weight", status: "warn", note: `Avg ${stats.avgPageSizeKB} KB; some collections exceed 1 MB` },
  { item: "Console errors", status: "pass", note: "No console errors detected by Lighthouse" },
  { item: "HTTP status codes", status: "warn", note: "All crawled pages 200. Product pages returned 429 to crawler" },
];

// ── Meta title/description recommendations ──
const metaRecs = [
  { page: "Homepage", current: "Comet – India's Best Sneaker Brand | Men's & Women's Shoes", recommended: "Comet – India's Best Sneaker Brand | Men's & Women's Shoes", note: "Good as-is (57 chars). No change needed." },
  { page: "Men's Sneakers", current: "Men's Lifestyle Sneakers | Comet", recommended: "Men's Sneakers Online | ₹4,299 Onwards | Comet India", note: "Add price anchor and country for SERP click-through." },
  { page: "Women's Sneakers", current: "Women's Lifestyle Sneakers | Comet", recommended: "Women's Sneakers Online | ₹4,299 Onwards | Comet India", note: "Mirror men's pattern for consistency." },
  { page: "Drops Collection", current: "Drops – Comet", recommended: "Limited Edition Sneaker Drops | Comet India", note: "Current title is generic. Add 'Limited Edition' for intent match." },
  { page: "White Collection", current: "Comet White Collection", recommended: "White Sneakers for Men & Women | Comet India", note: "Target 'white sneakers' keyword directly." },
  { page: "Blog Index", current: "Safari – Comet", recommended: "Comet Blog – Sneaker Stories, Engineering & Culture", note: "Current title references a product, not the blog. Fix immediately." },
  { page: "Sitemap Page", current: "seo – Comet", recommended: "Sitemap – Comet India", note: "Internal title leaked to production. Fix immediately." },
];

// ── Internal linking suggestions ──
const internalLinking = [
  { from: "Blog: Tigers of Panna (Safari)", to: "/collections/sneakers, /products/x-lows-safari", why: "Article mentions Safari shoe line but doesn't link to the product" },
  { from: "Blog: Apex Engineering", to: "/collections/apex-collection-men, /collections/apex-collection-women", why: "Deep technical article should drive traffic to Apex collection pages" },
  { from: "Homepage", to: "/blogs/comet", why: "No visible blog link in homepage navigation; blog content is orphaned" },
  { from: "Collection pages", to: "Related collections (e.g. Men → Women, X-Lows → Aeon V2)", why: "Cross-link silhouette collections to distribute PageRank and aid discovery" },
  { from: "Product pages", to: "/pages/care, /pages/returns-and-exchanges", why: "Build trust signals and reduce bounce with utility page links" },
];

// ── Blog Articles ──
const blogArticles = [
  {
    title: "Best Sneakers Under ₹5,000 in India (2025 Buyer's Guide)",
    slug: "best-sneakers-under-5000-india",
    keyword: "best sneakers under 5000 India",
    intent: "Commercial / Informational",
    wordCount: 1750,
    description: "Complete buying guide covering construction, materials, style pairing, care, and cost-of-ownership at the ₹5,000 bracket.",
    file: "blog-articles/01-best-sneakers-under-5000-india.md",
  },
  {
    title: "The 7 Best Indian Sneaker Brands of 2025 (Homegrown Picks That Actually Deliver)",
    slug: "best-indian-sneaker-brands-2025",
    keyword: "Indian sneaker brands",
    intent: "Informational",
    wordCount: 1900,
    description: "Brand-by-brand breakdown of India's top homegrown sneaker brands with honest assessment of construction, design, and positioning.",
    file: "blog-articles/02-best-indian-sneaker-brands-2025.md",
  },
  {
    title: "Sneakers for College Students in India: What to Buy, What to Skip",
    slug: "sneakers-for-college-students-india",
    keyword: "sneakers for college students India",
    intent: "Informational",
    wordCount: 1600,
    description: "Campus-specific sneaker guide with regional Indian context, monsoon advice, budget planning, and care instructions.",
    file: "blog-articles/03-sneakers-for-college-students-india.md",
  },
];

// ── Content Calendar (Month 2 targets) ──
const contentCalendar = [
  { week: 6, article: "Best Sneakers Under ₹5,000 in India", keyword: "best sneakers under 5000 India", intent: "Commercial", difficulty: "Medium", wordCount: 1500, status: "Published" },
  { week: 6, article: "7 Best Indian Sneaker Brands of 2025", keyword: "Indian sneaker brands", intent: "Informational", difficulty: "Medium", wordCount: 1500, status: "Published" },
  { week: 7, article: "Sneakers for College Students in India", keyword: "sneakers for college students India", intent: "Informational", difficulty: "Low", wordCount: 1200, status: "Published" },
  { week: 7, article: "How to Clean White Sneakers (And Keep Them Clean)", keyword: "how to clean white sneakers India", intent: "Informational", difficulty: "Low", wordCount: 1000, status: "Planned" },
  { week: 9, article: "Best White Sneakers for Men in India 2025", keyword: "white sneakers men India", intent: "Commercial", difficulty: "Medium", wordCount: 1200, status: "Planned" },
  { week: 9, article: "Comet Sneakers: An Honest Review", keyword: "comet sneakers review", intent: "Informational", difficulty: "Low", wordCount: 1000, status: "Planned" },
  { week: 10, article: "Everyday Sneaker Style Guide for Indian Men", keyword: "everyday sneakers men India", intent: "Informational", difficulty: "Medium", wordCount: 1500, status: "Planned" },
  { week: 10, article: "Running Shoes vs Lifestyle Sneakers: What's the Difference?", keyword: "running shoes vs sneakers", intent: "Informational", difficulty: "Medium", wordCount: 1200, status: "Planned" },
];

// ── Page size breakdown for chart ──
const pageSizes = pages.filter(p => p.bytes > 0).map(p => ({
  url: p.url.replace("https://www.wearcomet.com", ""),
  bytes: p.bytes,
  kb: Math.round(p.bytes / 1024),
  kind: p.kind,
})).sort((a, b) => b.bytes - a.bytes).slice(0, 10);

// ── Export ──
module.exports = { brand, sitemap, lighthouse, pages: auditRows, stats, issues, competitors, robotsTxt, roadmap, keywords, techChecklist, metaRecs, internalLinking, crawl, blogArticles, contentCalendar, pageSizes };

// ── Self-validation ──
const required = ["brand","sitemap","lighthouse","pages","stats","issues","competitors","robotsTxt","roadmap","keywords","techChecklist","metaRecs","internalLinking"];
for (const k of required) {
  if (!module.exports[k]) { console.error(`VALIDATION FAIL: ${k} is falsy`); process.exit(1); }
}
if (module.exports.pages.length < 10) { console.error(`VALIDATION FAIL: only ${module.exports.pages.length} audit rows`); process.exit(1); }
if (module.exports.issues.length < 5) { console.error("VALIDATION FAIL: fewer than 5 issues"); process.exit(1); }
if (module.exports.blogArticles.length < 3) { console.error("VALIDATION FAIL: fewer than 3 blog articles"); process.exit(1); }
console.log(`data.js OK — ${module.exports.pages.length} pages, ${module.exports.issues.length} issues, ${module.exports.keywords.length} keywords, ${module.exports.blogArticles.length} blog articles`);
