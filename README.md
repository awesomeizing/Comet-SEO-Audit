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
| **Pages Analysed** | 28 (+ 12 product pages rate-limited) |
| **Lighthouse Tested** | Homepage, Collection, Product |

## Key Findings

- **Lighthouse SEO Score:** 92/100 across all three tested pages
- **Image Alt Coverage:** Only 42% — 58% of images site-wide are missing alt text
- **Empty Meta Descriptions:** 7 collection/info pages with no meta description at all
- **Blog Content:** Only 3 articles total — massive content gap for organic discovery
- **Collection Bloat:** 189 collections in sitemap, many are internal swatch variants
- **Technical Foundation:** Strong — HTTPS, robots.txt, canonicals, AI-crawler policy all configured

## Deliverables

| File | Description |
|------|-------------|
| `Comet-SEO-Audit.pdf` | Full SEO audit report (12 pages) |
| `Comet-SEO-Audit-Deck.pptx` | Case study presentation (12 slides) |
| `Comet-SEO-Audit-Data.xlsx` | Spreadsheet with page audit, issues, keywords, checklist |
| `visuals/` | PNG visual assets (score dashboard, issues, checklist, roadmap) |
| `data/crawl-comet.json` | Raw crawl data (40 pages) |
| `data/lighthouse-*/` | Lighthouse JSON + HTML reports |

## Methodology

1. **Web Crawl:** Python stdlib crawler sampled 40 pages from the XML sitemap
2. **Lighthouse:** Chrome Lighthouse audits on 3 representative page types
3. **Robots.txt Analysis:** Full review of crawl directives and AI-crawler policies
4. **Sitemap Analysis:** Structure review of 444 declared URLs

## Build

```bash
cd build
npm install
node data.js            # validate data model
node build.js all       # render PDF + PNG visuals
node deck.js            # generate PPTX presentation
python build_xlsx.py    # generate Excel spreadsheet
```

Requires Node.js 18+, Chrome/Edge, and Python 3 with openpyxl.

## 90-Day Roadmap Summary

| Phase | Focus | Key Actions |
|-------|-------|-------------|
| **Month 1** | Foundation | Fix alt text, write meta descriptions, clean H2s, consolidate duplicates |
| **Month 2** | Content & On-Page | Publish 4 articles, add Product schema, optimise titles |
| **Month 3** | Growth & Monitoring | 4 more articles, internal linking, WebP images, rank tracking |

---

*Built with the same toolchain as Projects 01–03: Node.js + Puppeteer for PDF/PNG, pptxgenjs for PPTX, openpyxl for XLSX.*
