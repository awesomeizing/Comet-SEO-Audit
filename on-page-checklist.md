# On-Page SEO Optimisation Checklist — Comet (wearcomet.com)

*Audit Date: November 2026 | Based on 28-page crawl + Lighthouse audits | Platform: Shopify*

---

> **How to use this checklist:** Work through each section in order. Items marked 🔴 are highest priority and should be completed in Month 1. Items marked 🟡 are Medium priority for Month 2. Items marked 🟢 are low priority or ongoing improvements.

---

## 1. Title Tags

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 1.1 | Every indexable page has a unique title tag | 🔴 | ✅ Mostly done | Blog index and sitemap page have generic/wrong titles |
| 1.2 | Title tags are 50–60 characters | 🔴 | ⚠️ Partial | Most good; some too short (Drops: "Drops – Comet" = 14 chars) |
| 1.3 | Primary keyword appears in the title | 🔴 | ⚠️ Partial | Men's/Women's pages good; collection pages weak |
| 1.4 | Brand name included in title (preferably at end) | 🟡 | ✅ Done | Shopify appends " – Comet" or " \| Comet" consistently |
| 1.5 | Blog index title references the blog (not a product) | 🔴 | ❌ Fix needed | Current: "Safari – Comet" → Recommended: "Comet Blog – Stories & Design" |
| 1.6 | Sitemap page title is descriptive | 🔴 | ❌ Fix needed | Current: "seo – Comet" → Recommended: "Sitemap – Comet India" |
| 1.7 | Terms of Service title has no trailing colon | 🟡 | ❌ Fix needed | Current: "Terms and conditions for use of website:" |
| 1.8 | No duplicate title tags across pages | 🟡 | ✅ All unique | — |
| 1.9 | Title tags don't use ALL CAPS | 🟢 | ⚠️ One issue | Blog article 3 title is fully capitalised |

**Recommended title rewrites:**

```
Blog Index:     Comet Blog – Sneaker Stories, Engineering & Culture
Sitemap:        Sitemap – Comet India
Drops:          Limited Edition Sneaker Drops | Comet India
White Coll.:    White Sneakers for Men & Women | Comet India
Men's:          Men's Sneakers Online | ₹4,299 Onwards | Comet India
Women's:        Women's Sneakers Online | ₹4,299 Onwards | Comet India
```

---

## 2. Meta Descriptions

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 2.1 | Every indexable page has a meta description | 🔴 | ❌ 7 pages missing | Drops, White, Swatches, Home collection, Swatches Aeon, Swatches Slides, Blog index |
| 2.2 | Meta descriptions are 120–155 characters | 🔴 | ⚠️ Partial | 3 blog articles have 300+ char auto-generated descriptions |
| 2.3 | Primary keyword appears within first 80 characters | 🔴 | ⚠️ Partial | Homepage and Men's/Women's good; others inconsistent |
| 2.4 | Meta descriptions include a call to action | 🟡 | ⚠️ Partial | "Shop online" / "Buy online" present on some pages |
| 2.5 | No duplicate meta descriptions | 🟡 | ✅ Done | — |
| 2.6 | Blog articles have manually written (not auto-generated) meta descriptions | 🔴 | ❌ Fix needed | All 3 articles use auto-excerpt, all truncated |
| 2.7 | Meta descriptions include a price point where relevant | 🟢 | ⚠️ Partial | Only homepage and Men's/Women's include "₹4,299" |

---

## 3. Heading Structure (H1, H2, H3)

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 3.1 | Every page has exactly one H1 | 🔴 | ⚠️ 2 pages missing H1 | Blog index and sitemap page |
| 3.2 | H1 contains the primary target keyword | 🔴 | ⚠️ Partial | Men's ("Comfortable Lifestyle Sneakers for Men") is good; many H1s are single words |
| 3.3 | H1 and title tag are related (not identical) | 🟡 | ✅ Done | — |
| 3.4 | H2 elements are content-only (not UI boilerplate) | 🔴 | ❌ Fix needed | "Recent Searches", "Trending Searches", "Cart(0)" appear as H2 on every page (~5 boilerplate H2s per page) |
| 3.5 | Heading hierarchy is logical (H1 → H2 → H3, no skipping) | 🟡 | ⚠️ Likely issue | Cannot verify without JS-rendered crawl |
| 3.6 | Blog articles have H2/H3 subheadings within content | 🟡 | ✅ Done | Article 3 has good subheading structure |
| 3.7 | Collection pages have descriptive H1 (not just the collection name) | 🟢 | ⚠️ Partial | Men's and Women's pages use descriptive H1; others use single-word H1 |

**H1 recommendations:**
```
Blog Index:  "Comet Blog: Sneaker Stories, Engineering & Culture"
Sitemap:     "Sitemap"  
Drops:       "Limited Edition Sneaker Drops"
White Coll.: "All-White Sneaker Collection for Men & Women"
```

---

## 4. Image Optimisation

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 4.1 | All product and lifestyle images have descriptive alt text | 🔴 | ❌ Critical — 58% missing | 52/90 on homepage alone missing alt text |
| 4.2 | Alt text describes what the image shows (not keyword-stuffed) | 🔴 | ❌ Fix needed | No alt text at all on most images |
| 4.3 | Alt text format: "[Product name] – [silhouette] – [view/context]" | 🟡 | — | Implement when fixing 4.1 |
| 4.4 | Hero images have alt text that includes brand and primary keyword | 🔴 | ❌ Fix needed | — |
| 4.5 | Images are served in next-gen format (WebP/AVIF) | 🟡 | ⚠️ Partial | Shopify CDN serves WebP in some contexts; not consistent |
| 4.6 | Images are lazy-loaded below the fold | 🟡 | ⚠️ Unknown | Requires JS-rendered inspection |
| 4.7 | Image file names are descriptive (not "IMG_0045.jpg") | 🟢 | ⚠️ Unknown | Shopify CDN renames files; check Shopify admin |
| 4.8 | No images above 500KB on product pages | 🟡 | ⚠️ Likely issue | Homepage HTML alone is 608KB suggesting large image payloads |

**Alt text formula to implement:**
```
Product image:   "Comet X-Lows Flamingo – Low-Top Lifestyle Sneaker – Side View"
Lifestyle image: "Person wearing Comet Aeon V2 Nebula sneakers on urban street"
Brand image:     "Comet – India's Homegrown Sneaker Brand – Never Shy Never Sorry"
```

---

## 5. Schema / Structured Data

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 5.1 | Homepage has Organization schema | ✅ | ✅ Done | Organization, WebSite, SearchAction all present |
| 5.2 | Homepage has WebSite schema with SearchAction | ✅ | ✅ Done | — |
| 5.3 | Collection pages have CollectionPage + BreadcrumbList + ItemList | ✅ | ✅ Done | — |
| 5.4 | Product pages have Product schema (with offers, price, availability) | 🔴 | ⚠️ Could not verify | Product pages returned 429 during crawl |
| 5.5 | Blog articles have BlogPosting schema | 🔴 | ❌ Fix needed | Articles only have Organization + ContactPoint |
| 5.6 | BlogPosting includes author, datePublished, headline, image | 🔴 | ❌ Fix needed | — |
| 5.7 | FAQ schema on relevant pages | 🟢 | ❌ Not present | Opportunity on product and collection pages |
| 5.8 | BreadcrumbList on all non-homepage pages | 🟡 | ⚠️ Partial | Collection pages have it; info pages do not |

---

## 6. Internal Links

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 6.1 | Blog articles link to relevant collection/product pages | 🔴 | ❌ Fix needed | Existing articles don't link to products they mention |
| 6.2 | Homepage has visible link to blog section | 🟡 | ❌ Fix needed | No blog link found in homepage navigation |
| 6.3 | Collection pages link to related collections | 🟡 | ⚠️ Partial | Men's/Women's don't cross-link to each other |
| 6.4 | Product pages link to care and returns pages | 🟢 | ⚠️ Unknown | Could not crawl product pages |
| 6.5 | Anchor text is descriptive (not "click here" or "read more") | 🟡 | ⚠️ Unknown | — |
| 6.6 | No broken internal links | 🟡 | ✅ All 200 OK | — |
| 6.7 | Duplicate contact pages are consolidated | 🔴 | ❌ Fix needed | /pages/contact AND /pages/contact-us both live |

---

## 7. URL Structure

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 7.1 | URLs are lowercase | ✅ | ✅ Done | — |
| 7.2 | URLs use hyphens (not underscores) | ✅ | ✅ Done | — |
| 7.3 | URLs are descriptive (not parameter strings) | ✅ | ✅ Done | — |
| 7.4 | Collection URLs use keyword-rich slugs where possible | 🟡 | ⚠️ Partial | /collections/multi-color-collection → better: /collections/colourful-sneakers |
| 7.5 | No indexed swatch/variant collection URLs | 🔴 | ❌ Fix needed | Swatch URLs in sitemap despite robots.txt Disallow |
| 7.6 | Canonical tags on all pages | ✅ | ✅ Done | Self-referencing canonicals confirmed |
| 7.7 | No trailing slashes inconsistency | ✅ | ✅ Done | — |

---

## 8. Content Quality

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 8.1 | Collection pages have descriptive category copy (100+ words) | 🟡 | ⚠️ Partial | Men's and Women's pages have copy; most others do not |
| 8.2 | Blog articles are 800+ words | 🟡 | ✅ Done | Existing articles are 1000–1770 words |
| 8.3 | Product descriptions are unique (not duplicated across colourways) | 🟡 | ⚠️ Could not verify | Product pages rate-limited |
| 8.4 | No thin pages (< 300 words) in the index | 🟡 | ⚠️ Issue | Multi-color-slides page: 766 words total |
| 8.5 | FAQ content exists on key pages | 🟢 | ❌ Not present | Opportunity on delivery, returns, care pages |

---

## 9. Technical Basics (On-Page)

| # | Check | Priority | Status | Notes |
|---|-------|----------|--------|-------|
| 9.1 | Canonical tag is correct on all pages | ✅ | ✅ Done | — |
| 9.2 | robots meta tag is not accidentally set to noindex | ✅ | ✅ Done | Robots field empty (indexable) on all crawled pages |
| 9.3 | Page loads in under 3 seconds (server response) | 🟡 | ✅ Fast server | Server response fast; total page weight is the issue |
| 9.4 | No mixed content (HTTP assets on HTTPS pages) | ✅ | ✅ Done | — |
| 9.5 | Mobile viewport meta tag present | ✅ | ✅ Done | — |
| 9.6 | No intrusive interstitials blocking content on mobile | 🟡 | ⚠️ Unknown | Cannot verify without rendered mobile crawl |

---

## Priority Summary

| Priority | Items | Effort | Expected Impact |
|----------|-------|--------|-----------------|
| 🔴 Critical (Month 1) | 12 items | Medium | Accessibility score, image search, SERP snippets |
| 🟡 High (Month 2) | 10 items | Medium | Content quality, structured data, internal linking |
| 🟢 Medium (Month 3+) | 8 items | Low-Medium | Long-term content and technical health |

---

*Checklist compiled from independent SEO audit of wearcomet.com (November 2026). Based on publicly crawled data. Not affiliated with or commissioned by Comet (Treqinox Private Limited).*
