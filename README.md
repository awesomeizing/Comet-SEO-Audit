# Comet SEO Audit — wearcomet.com

Independent SEO audit and case study for **Comet** (wearcomet.com), India's homegrown D2C sneaker brand built on Shopify.

> **Disclaimer:** This is an independent educational project created for portfolio purposes. It is not commissioned by, affiliated with, or endorsed by Comet (Treqinox Private Limited).

---

## Project Overview

| Detail | Value |
|--------|-------|
| **Brand** | Comet (wearcomet.com) |
| **Platform** | Shopify |
| **Crawl Date** | 2026-11-24 |
| **Pages Analysed** | 28 (+ 12 product pages rate-limited by Shopify) |
| **Lighthouse Tested** | Homepage · Collection · Product |
| **Blog Articles Produced** | 3 full SEO articles written as deliverables |

## Key Findings

| Issue | Severity | Status |
|-------|----------|--------|
| 58% of images missing alt text | 🔴 Critical | Unfixed |
| 7 pages with no meta description | 🔴 Critical | Unfixed |
| Boilerplate H2s on every page | 🟡 High | Unfixed |
| Only 3 blog articles total | 🟡 High | Addressed in this project |
| 189 collections in sitemap | 🟡 Medium | Recommendation made |
| Blog index titled "Safari – Comet" | 🟡 Medium | Recommendation made |
| Duplicate /contact and /contact-us pages | 🟡 Medium | Recommendation made |
| Article pages missing BlogPosting schema | 🟡 Medium | Recommendation made |
| **HTTPS + robots.txt + canonicals** | ✅ Pass | Strong technical foundation |
| **AI crawler policy (llms.txt)** | ✅ Pass | Ahead of most competitors |

## Deliverables

| File | Description |
|------|-------------|
| [`Comet-SEO-Audit.pdf`](Comet-SEO-Audit.pdf) | Full 15-page SEO audit report |
| [`Comet-SEO-Audit-Deck.pptx`](Comet-SEO-Audit-Deck.pptx) | 12-slide case study presentation |
| [`Comet-SEO-Audit-Data.xlsx`](Comet-SEO-Audit-Data.xlsx) | 8-tab spreadsheet: page audit, issues, keywords, checklist, sitemap, recommendations, content calendar, blog articles |
| [`on-page-checklist.md`](on-page-checklist.md) | Detailed 40-point on-page SEO checklist with status and priority |
| [`90-day-roadmap.md`](90-day-roadmap.md) | Week-by-week 90-day organic growth roadmap with effort and cost estimates |
| [`blog-articles/01-best-sneakers-under-5000-india.md`](blog-articles/01-best-sneakers-under-5000-india.md) | Full SEO article: "Best Sneakers Under ₹5,000 in India" (1,750+ words) |
| [`blog-articles/02-best-indian-sneaker-brands-2025.md`](blog-articles/02-best-indian-sneaker-brands-2025.md) | Full SEO article: "Best Indian Sneaker Brands of 2025" (1,900+ words) |
| [`blog-articles/03-sneakers-for-college-students-india.md`](blog-articles/03-sneakers-for-college-students-india.md) | Full SEO article: "Sneakers for College Students in India" (1,600+ words) |
| [`visuals/`](visuals/) | 7 high-res PNG visual assets |

## Methodology

1. **Web Crawl:** Python stdlib crawler — 40 pages sampled from the XML sitemap (Nov 24, 2026)
2. **Lighthouse:** Chrome Lighthouse audits on 3 representative page types (homepage, men's collection, product)
3. **Robots.txt & Sitemap Analysis:** Full structural review of 444 declared URLs
4. **On-Page Audit:** Title, meta, H1, schema, alt coverage, page weight per page
5. **Keyword Research:** Qualitative mapping of 15 target queries across 3 intent types
6. **Content Creation:** 3 full SEO blog articles written as proof-of-concept deliverables

## Lighthouse Score Summary

| Page | SEO | Accessibility | Best Practices |
|------|-----|---------------|----------------|
| Homepage | 92 | 81 | 65 |
| Collection (Men's) | 92 | 81 | 65 |
| Product (X-Lows Light) | 92 | 66 | 62 |

## Blog Articles (Full Deliverables)

Three complete, keyword-targeted articles were written to demonstrate the content strategy:

| # | Title | Target Keyword | Words |
|---|-------|----------------|-------|
| 1 | Best Sneakers Under ₹5,000 in India | `best sneakers under 5000 India` | 1,750+ |
| 2 | The 7 Best Indian Sneaker Brands of 2025 | `Indian sneaker brands` | 1,900+ |
| 3 | Sneakers for College Students in India | `sneakers for college students India` | 1,600+ |

## 90-Day Roadmap Summary

| Phase | Weeks | Key Actions |
|-------|-------|-------------|
| **Month 1 — Foundation** | 1–4 | Alt text sprint, meta descriptions, theme H2 fix, duplicate page consolidation, BlogPosting schema, GSC setup |
| **Month 2 — Content** | 5–8 | Title rewrites, 4 blog articles published, internal linking, Product schema verification |
| **Month 3 — Growth** | 9–12 | 4 more articles, FAQ schema, rank tracking, image optimisation, Q2 planning |

## Build Instructions

```bash
cd build
npm install
node data.js            # validate data model
node build.js all       # render PDF + 7 PNG visuals
node deck.js            # generate PPTX presentation
python build_xlsx.py    # generate 8-tab Excel spreadsheet
```

**Requirements:** Node.js 18+, Chrome or Edge, Python 3.8+ with openpyxl.

---

*Built with the same toolchain as Projects 01–03: Node.js + Puppeteer for PDF/PNG, pptxgenjs for PPTX, openpyxl for XLSX. Design system: Inter + Space Grotesk, navy #1B2340 / accent #FF4F2E.*
