# 90-Day Organic Growth Roadmap — Comet (wearcomet.com)

*Prepared as part of the Comet SEO Audit Case Study | November 2026*

---

## Overview

This roadmap translates the audit findings into a concrete, week-by-week execution plan. It is structured around three phases: **Foundation** (fix what's broken), **Content** (build what's missing), and **Growth** (scale what's working).

**Goal:** Move from a reactive, technically adequate SEO posture to a proactive, content-led organic growth engine — without requiring a dedicated SEO hire. These recommendations are designed to be executed by an existing team of 2–3 people with 10–15 hours of SEO-related work per week.

**Expected outcomes by Day 90:**
- Image alt text: 0% → 100% coverage on key pages
- Pages with meta descriptions: 21/28 → 28/28
- Blog articles: 3 → 11 published
- Boilerplate H2 issues: Resolved at theme level
- GSC property: Set up and monitored weekly

---

## Month 1: Foundation (Weeks 1–4)

**Theme:** Fix what's broken. No new content, no new pages. Pure technical debt clearance.

The highest-ROI SEO work you can do in Month 1 is fixing existing pages rather than creating new ones. Google is already crawling the site — the goal is to ensure that what it finds and indexes is accurate, complete, and competitive.

---

### Week 1: Alt Text Sprint

**Priority:** 🔴 Critical  
**Effort:** 8–10 hours  
**Who:** Designer or developer with Shopify access

**Day 1–2:**
- Export all product images from Shopify admin (Media library)
- Create a naming convention: `[Brand] [Product Name] [Colourway] – [View] – [Context]`
  - Example: `Comet X-Lows Flamingo – Side View – Lifestyle`
- Begin writing alt text for X-Lows product images (highest traffic collection)

**Day 3–4:**
- Continue alt text for Aeon V2 and Aeres collections
- Write alt text for all homepage hero images, lifestyle shots, and collection thumbnails

**Day 5:**
- Update all blog article images (43 images on Tigers of Panna article alone)
- Review and QA: check that no alt text is keyword-stuffed or identical across images

**Tracking:** Count images with/without alt before and after. Target: 100% coverage on homepage and top 5 collection pages.

---

### Week 2: Meta Description Completion

**Priority:** 🔴 Critical  
**Effort:** 4–6 hours  
**Who:** Copywriter or content manager

Write and deploy meta descriptions for all 7 pages currently missing them:

| Page | Recommended Meta Description | Chars |
|------|------------------------------|-------|
| /collections/drops | Shop Comet's limited sneaker drops — exclusive silhouettes and colourways available for a short time. Never Shy, Never Sorry. | 128 |
| /collections/all-white-collection | Shop Comet's all-white sneaker collection. Classic clean styles starting at ₹4,299. Free delivery. Buy online. | 109 |
| /collections/multi-color-collection | Explore Comet's multicolour X-Lows collection — 30+ bold colourways in India's most distinctive low-top sneaker. | 112 |
| /collections/home | Discover Comet's full sneaker range — X-Lows, Aeon V2, Aeres, Apex. India's best homegrown sneaker brand from ₹4,299. | 118 |
| /collections/multi-color-slides | Browse Comet's multicolour slides collection. Comfortable, distinctive, and made for bold personalities. | 102 |
| /collections/aeon-multicolor | Comet Aeon V2 in bold multicolour swatches. Lifestyle sneakers with a fashion-forward sole unit. From ₹4,799. | 112 |
| /blogs/comet | Comet Blog — stories, engineering insights, and the thinking behind India's most distinctive sneaker brand. | 104 |

Also rewrite the 3 blog article meta descriptions (replace auto-generated excerpts):

| Article | Recommended Meta Description |
|---------|------------------------------|
| Tigers of Panna | The story behind Comet's Safari collection — inspired by George Matthew and India's most remarkable conservation comeback at Panna Tiger Reserve. |
| Apex: A First | How Comet built the Apex: India's first sneaker with a proprietary sole unit designed from the ground up for Indian conditions. |
| Apex Engineering | The engineering behind Comet's Apex sneaker — sole composition, materials, testing methodology, and what it took to build India's most technical shoe. |

---

### Week 3: Theme-Level Fixes

**Priority:** 🔴 Critical  
**Effort:** 3–5 hours  
**Who:** Shopify developer

**Boilerplate H2 fix:**
In the Shopify theme code, locate the elements creating H2 tags for:
- "Recent Searches"
- "Trending Searches"  
- "Cart(0)"
- "REGISTER TO GET NOTIFIED"
- "Thank you for your response."

Change these from `<h2>` to `<div>` or `<p>` with appropriate ARIA labels where needed. This is a one-time fix that affects every page on the site.

**Blog index fix:**
Assign a correct title to the `/blogs/comet` page ("Comet Blog – Sneaker Stories, Engineering & Culture") and add an H1.

**Sitemap page fix:**
Update the internal title of `/pages/sitemap` from "seo" to "Sitemap". Add an H1.

**Duplicate contact page:**
301 redirect `/pages/contact-us` → `/pages/contact`. Verify redirect in Screaming Frog or Google Search Console after deployment.

---

### Week 4: Structured Data & GSC Setup

**Priority:** 🔴 Critical  
**Effort:** 5–7 hours  
**Who:** Developer + SEO lead

**BlogPosting schema for all 3 articles:**
Add the following JSON-LD to each article page:
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "[Article title]",
  "datePublished": "[ISO 8601 date]",
  "dateModified": "[ISO 8601 date]",
  "author": {
    "@type": "Organization",
    "name": "Comet"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Comet",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.wearcomet.com/[logo-url]"
    }
  },
  "image": "[Featured image URL]",
  "description": "[Meta description]"
}
```

**Google Search Console:**
- Verify wearcomet.com property in GSC (DNS TXT record method recommended)
- Submit XML sitemap
- Request indexing for the 7 pages with new meta descriptions
- Set up weekly GSC review cadence (Core Web Vitals, Coverage, Performance reports)

**Sitemap cleanup:**
Identify all swatch collection URLs in `/sitemap.xml` that should be excluded. Add `noindex` meta tag to each or block via sitemap removal. Target: reduce indexed collections from 189 to ~40 customer-facing collections.

---

## Month 2: Content (Weeks 5–8)

**Theme:** Build the content infrastructure that Month 1 didn't address. First 4 keyword-targeted blog articles go live.

---

### Week 5: Title Tag Rewrites + Internal Linking Audit

**Effort:** 4–5 hours

Implement the title tag rewrites for all pages identified in the checklist. Test in GSC rich results tool after deployment.

Build an internal linking map:
- Every blog article should link to 2–3 relevant collection or product pages
- Men's and Women's collection pages should link to each other
- Homepage navigation should include a visible link to the blog
- Product care pages should be linked from product and collection pages

---

### Week 6–7: Publish First 4 Blog Articles

**Priority:** 🟡 High  
**Effort:** 20–25 hours total (5–6 hours per article)

| # | Article Title | Target Keyword | Search Intent | Target Word Count |
|---|---------------|----------------|---------------|-------------------|
| 1 | Best Sneakers Under ₹5,000 in India (2025 Guide) | best sneakers under 5000 | Commercial | 1,500+ |
| 2 | The 7 Best Indian Sneaker Brands of 2025 | Indian sneaker brands | Informational | 1,500+ |
| 3 | Sneakers for College Students in India | sneakers for college students | Informational | 1,200+ |
| 4 | How to Clean White Sneakers (And Keep Them Clean) | how to clean white sneakers | Informational | 1,000+ |

Each article should:
- Include the target keyword in H1, first paragraph, and at least 2 H2 subheadings
- Link to 2–3 relevant Comet collection pages
- Include a natural FAQ section (supports FAQ schema)
- Be written at a reading level appropriate for the target audience

---

### Week 8: Product Page Schema Verification

**Effort:** 4–6 hours

Use Shopify's built-in structured data or a reputable schema app to verify Product schema on product pages. Priority verification for:
- X-Lows collection (highest traffic likelihood)
- Aeon V2 collection
- Apex collection (most content written about it)

Check in Google's Rich Results Test: each product page should return Product schema with name, image, price, priceCurrency, and availability.

---

## Month 3: Growth (Weeks 9–12)

**Theme:** Scale. Measure. Iterate. The Month 1 and 2 fixes should be showing early results in GSC by now — use the data to prioritise Month 3 work.

---

### Week 9: Publish Next 4 Articles + Image Optimisation

**New articles:**
| # | Article Title | Target Keyword |
|---|---------------|----------------|
| 5 | Best White Sneakers for Men in India | white sneakers men India |
| 6 | Comet Sneakers Review: An Honest Assessment | comet sneakers review |
| 7 | Everyday Sneaker Style Guide for Indian Men | everyday sneakers men India |
| 8 | Running Shoes vs Lifestyle Sneakers: What's the Difference? | running shoes vs sneakers |

**Image optimisation push:**
- Convert homepage hero images to WebP format
- Implement lazy loading for all below-the-fold images
- Run PageSpeed Insights after changes and document improvement

---

### Week 10: FAQ Schema Implementation

Add FAQ structured data to:
- Key collection pages (Men's, Women's, Drops)
- FAQ page `/pages/faq`
- Returns & Exchanges page (convert policy bullet points into FAQ schema)

---

### Week 11: Rank Tracking Setup + Backlink Baseline

**Rank tracking:**
Set up tracking for top 20 target keywords in a free tool (Google Search Console queries, Ubersuggest, or SE Ranking):
- comet sneakers (navigational)
- Indian sneaker brands (informational)
- sneakers for men India (commercial)
- sneakers for women India (commercial)
- white sneakers India (commercial)
- best sneakers under 5000 (informational/commercial)
- sneakers for college students (informational)
- x-lows sneakers (navigational)
- lifestyle sneakers India (commercial)
- homegrown sneaker brands India (informational)

**Backlink baseline:**
Run a free Ahrefs or Moz Site Explorer check to establish baseline domain authority and top linking pages. Document this as the Month 3 baseline.

---

### Week 12: Monthly SEO Review + Quarter 2 Planning

**90-Day Review Checklist:**
- [ ] All pages have meta descriptions
- [ ] Image alt coverage: 100% on key pages
- [ ] Boilerplate H2s removed from theme
- [ ] Duplicate contact page consolidated
- [ ] BlogPosting schema on all articles
- [ ] 8 blog articles published
- [ ] GSC property active with sitemap submitted
- [ ] Rank tracking in place for 20 keywords
- [ ] PageSpeed scores documented
- [ ] Sitemap cleaned of swatch pages

**Quarter 2 Priorities (Day 91–180):**
- Build backlinks through PR, brand partnerships, and product reviews
- Create collection-specific landing pages for high-volume colour queries ("white sneakers", "black sneakers")
- Develop a topical cluster around "Indian sneakers" to build topical authority
- Consider an "About Comet" expanded page targeting brand story queries

---

## Success Metrics

| Metric | Baseline (Nov 2026) | Target (90 Days) |
|--------|---------------------|------------------|
| Pages with meta descriptions | 21/28 | 28/28 |
| Image alt coverage | 42% | 95%+ |
| Blog articles published | 3 | 11 |
| GSC impressions (est.) | Unknown | Establish baseline |
| Boilerplate H2s | ~5 per page | 0 |
| Indexed swatch collections | ~100 | <30 |
| BlogPosting schema | 0/3 articles | 3/3 articles |

---

## Budget Estimate

| Activity | Estimated Time | External Cost |
|----------|----------------|---------------|
| Alt text writing (all images) | 15–20 hrs | ₹0 (in-house) or ~₹8,000 freelance |
| Meta description copywriting | 4–6 hrs | ₹0 (in-house) or ~₹3,000 freelance |
| Developer time (H2 fix, schema, redirects) | 8–12 hrs | ~₹10,000–₹15,000 |
| Blog content (8 articles × 1,500 words) | 40–50 hrs | ₹0 (in-house) or ~₹32,000 freelance |
| Rank tracking tool | Ongoing | ₹0–₹2,000/month |
| GSC setup | 2–3 hrs | ₹0 |
| **Total estimated cost (outsourced)** | — | **~₹55,000–₹60,000** |
| **Total if in-house** | 70–90 hrs | **₹0 direct cost** |

---

*Roadmap prepared as part of the Comet SEO Audit Case Study (November 2026). Not affiliated with or commissioned by Comet (Treqinox Private Limited). All recommendations are based on established SEO best practices and publicly available crawl data.*
