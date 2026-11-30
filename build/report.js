// ───────────────────────────────────────────────────────────────
// report.js  –  Comet SEO Audit HTML report generator
// ───────────────────────────────────────────────────────────────
"use strict";
const D = require("./data");

const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const scoreClass = (s) => s >= 0.9 ? "green" : s >= 0.5 ? "orange" : "red";

function render(CSS) {
  // ── Cover ──
  let h = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${CSS}</style></head><body>`;

  h += `<div class="page cover">
    <div class="kicker">SEO AUDIT REPORT</div>
    <h1>Comet (wearcomet.com)</h1>
    <div class="sub">Comprehensive SEO audit for India's homegrown D2C sneaker brand</div>
    <div class="meta">
      Platform: Shopify &nbsp;|&nbsp; Crawl date: ${D.brand.crawlDate} &nbsp;|&nbsp; Pages analysed: ${D.stats.pagesCrawled}<br>
      Lighthouse tested: Homepage, Collection, Product &nbsp;|&nbsp; Sitemap URLs: ${D.sitemap.totalURLs}
    </div>
  </div>`;

  // ── Executive Summary ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Executive Summary</h2>
    <p style="margin-bottom:20px;">This audit analyses ${D.stats.pagesCrawled} pages of <strong>wearcomet.com</strong> across the homepage, ${D.pages.filter(p=>p.kind==="collections").length} collection pages, ${D.pages.filter(p=>p.kind==="pages").length} info pages, ${D.pages.filter(p=>p.kind==="articles").length} blog articles, and 1 blog index. An additional ${D.stats.pagesBlocked} product pages were rate-limited (HTTP 429) by Shopify's bot protection.</p>

    <div class="stat-row">
      <div class="stat-box"><div class="num">${Math.round(D.lighthouse.home.seo * 100)}</div><div class="lbl">Lighthouse SEO Score</div></div>
      <div class="stat-box"><div class="num">${D.stats.altCoverageOverall}%</div><div class="lbl">Image Alt Coverage</div></div>
      <div class="stat-box"><div class="num">${D.stats.pagesWithEmptyMeta}</div><div class="lbl">Pages Missing Meta Desc</div></div>
      <div class="stat-box"><div class="num">${D.issues.filter(i=>i.severity==="critical").length}</div><div class="lbl">Critical Issues</div></div>
    </div>

    <h3 style="margin:20px 0 10px;">Key Findings</h3>
    <ul style="padding-left:20px; font-size:10.5pt; line-height:1.8;">
      <li><strong>Strong technical foundation:</strong> HTTPS, robots.txt, canonical tags, and XML sitemap are all properly configured. Progressive AI-crawler policy with llms.txt is ahead of most competitors.</li>
      <li><strong>Critical accessibility gap:</strong> ${D.stats.totalMissingAlt} of ${D.stats.totalImages} images (${100 - D.stats.altCoverageOverall}%) lack alt text — the single biggest issue dragging down both accessibility and image search visibility.</li>
      <li><strong>Content metadata gaps:</strong> ${D.stats.pagesWithEmptyMeta} pages have empty meta descriptions, and ${D.stats.pagesWithMissingH1} pages are missing H1 tags entirely.</li>
      <li><strong>Thin blog content:</strong> Only 3 blog articles exist. No content targets high-volume discovery queries like "best sneakers under 5000" or "white sneakers for college".</li>
      <li><strong>Collection bloat:</strong> 189 collections in the sitemap, many being internal swatch variants that waste crawl budget.</li>
      <li><strong>Boilerplate heading pollution:</strong> Every page has ~${D.stats.avgBoilerplateH2} non-content H2 elements from the Shopify theme.</li>
    </ul>
  </div>`;

  // ── Lighthouse Scores ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Lighthouse Audit Scores</h2>
    <p style="margin-bottom:20px;">Lighthouse audits were run on three representative pages. Performance scores are excluded as they vary with network conditions; the focus is on SEO, Accessibility, and Best Practices.</p>`;

  for (const [label, data] of [["Homepage", D.lighthouse.home], ["Collection (Men's Sneakers)", D.lighthouse.collection], ["Product (X-Lows Light)", D.lighthouse.product]]) {
    h += `<h3 style="margin:20px 0 10px;">${label}</h3>
    <p class="small muted" style="margin-bottom:12px;">${data.url}</p>
    <div class="score-grid" style="grid-template-columns: repeat(3, 1fr);">`;
    for (const [cat, score] of [["SEO", data.seo], ["Accessibility", data.accessibility], ["Best Practices", data.bestPractices]]) {
      if (score !== null) {
        h += `<div class="score-card">
          <div class="score-ring ${scoreClass(score)}">${Math.round(score * 100)}</div>
          <div class="label">${cat}</div>
        </div>`;
      }
    }
    h += `</div>`;
  }
  h += `</div>`;

  // ── Technical SEO Checklist ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Technical SEO Checklist</h2>
    <p style="margin-bottom:16px;">Assessment of core technical SEO elements based on crawl data and Lighthouse reports.</p>
    <ul class="checklist">`;
  for (const c of D.techChecklist) {
    h += `<li><span class="badge ${c.status}">${c.status}</span> <div><strong>${esc(c.item)}</strong><br><span class="small muted">${esc(c.note)}</span></div></li>`;
  }
  h += `</ul></div>`;

  // ── Robots.txt Analysis ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Robots.txt & Crawl Policy Analysis</h2>
    <div class="stat-row" style="grid-template-columns: repeat(3, 1fr);">
      <div class="stat-box"><div class="num" style="font-size:24px;">✓</div><div class="lbl">Sitemap Declared</div></div>
      <div class="stat-box"><div class="num" style="font-size:24px;">${D.robotsTxt.aiCrawlersList.length}</div><div class="lbl">AI Crawlers Allowed</div></div>
      <div class="stat-box"><div class="num" style="font-size:24px;">✓</div><div class="lbl">Swatches Blocked</div></div>
    </div>

    <h3 style="margin:20px 0 10px;">Notable robots.txt Rules</h3>
    <table class="t">
      <tr><th>Rule</th><th>Assessment</th></tr>
      <tr><td>Sort/filter parameter blocking</td><td><span class="badge pass">PASS</span> Prevents duplicate content from faceted navigation</td></tr>
      <tr><td>Swatch collection blocking</td><td><span class="badge pass">PASS</span> <code>Disallow: /collections/*swatch*</code> correctly blocks internal variant pages</td></tr>
      <tr><td>AI crawler access</td><td><span class="badge pass">PASS</span> GPTBot, ClaudeBot, PerplexityBot, etc. are explicitly allowed — progressive policy for AI search visibility</td></tr>
      <tr><td>Ahrefs crawl delay</td><td><span class="badge info">INFO</span> 10-second crawl delay for AhrefsBot — reasonable rate limiting</td></tr>
      <tr><td>Nutch blocked</td><td><span class="badge pass">PASS</span> Full block on Nutch crawler</td></tr>
      <tr><td>llms.txt reference</td><td><span class="badge pass">PASS</span> Brand context file for AI search engines — ahead of most Indian D2C brands</td></tr>
    </table>
  </div>`;

  // ── On-Page Audit: Page-by-Page ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">On-Page SEO Audit</h2>
    <p style="margin-bottom:16px;">Detailed analysis of title tags, meta descriptions, headings, and image alt coverage for each crawled page.</p>
    <table class="t">
      <tr><th style="width:28%;">Page</th><th>Title (chars)</th><th>Meta Desc</th><th>H1</th><th>Alt %</th><th>Words</th></tr>`;
  for (const p of D.pages) {
    const shortUrl = p.url.replace("https://www.wearcomet.com", "");
    h += `<tr>
      <td><span class="url">${esc(shortUrl || "/")}</span></td>
      <td><span class="badge ${p.titleStatus}">${p.titleStatus}</span> <span class="small">(${p.titleLen})</span></td>
      <td><span class="badge ${p.metaStatus}">${p.metaStatus}</span> <span class="small">(${p.metaLen})</span></td>
      <td><span class="badge ${p.h1Status}">${p.h1Status}</span></td>
      <td>${p.altCoverage}%</td>
      <td>${p.words}</td>
    </tr>`;
  }
  h += `</table></div>`;

  // ── Issues & Recommendations ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Issues & Recommendations</h2>
    <p style="margin-bottom:16px;">${D.issues.length} issues identified, prioritised by severity.</p>`;
  for (const issue of D.issues) {
    h += `<div class="issue-row">
      <div><span class="sev ${issue.severity}">${issue.severity}</span></div>
      <div>
        <strong>${esc(issue.title)}</strong>
        <p class="small" style="margin:4px 0;">${esc(issue.desc)}</p>
        <p class="small" style="color:var(--pass);"><strong>Recommendation:</strong> ${esc(issue.rec)}</p>
      </div>
    </div>`;
  }
  h += `</div>`;

  // ── Meta Title & Description Recommendations ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Meta Title & Description Recommendations</h2>
    <p style="margin-bottom:16px;">Before/after recommendations for key pages.</p>`;
  for (const m of D.metaRecs) {
    h += `<h4 style="margin:16px 0 8px;">${esc(m.page)}</h4>
    <div class="ba">
      <div class="before"><div class="label">Current</div>${esc(m.current)}</div>
      <div class="after"><div class="label">Recommended</div>${esc(m.recommended)}</div>
    </div>
    <p class="small muted">${esc(m.note)}</p>`;
  }
  h += `</div>`;

  // ── Keyword Opportunities ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Keyword Opportunities</h2>
    <p style="margin-bottom:16px;">Target keywords based on the Indian sneaker market. Exact search volumes require tools like Ahrefs or SEMrush; intent and difficulty are assessed qualitatively.</p>
    <table class="t">
      <tr><th>Keyword</th><th>Intent</th><th>Difficulty</th><th>Current Page</th><th>Status</th></tr>`;
  for (const k of D.keywords) {
    const cls = k.intent === "Commercial" ? "kw-commercial" : k.intent === "Informational" ? "kw-informational" : "kw-navigational";
    h += `<tr class="${cls}">
      <td>${esc(k.keyword)}</td>
      <td>${esc(k.intent)}</td>
      <td>${esc(k.difficulty)}</td>
      <td class="small">${esc(k.page)}</td>
      <td class="small">${esc(k.status)}</td>
    </tr>`;
  }
  h += `</table></div>`;

  // ── Competitor Analysis ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Competitor SEO Landscape</h2>
    <p style="margin-bottom:16px;">Key competitors in the Indian sneaker e-commerce space and their SEO positioning.</p>
    <table class="comp">
      <tr><th>Brand</th><th>Domain</th><th>SEO Strength</th><th>Weakness / Gap</th></tr>`;
  for (const c of D.competitors) {
    h += `<tr><td><strong>${esc(c.name)}</strong></td><td class="small">${esc(c.domain)}</td><td>${esc(c.strength)}</td><td>${esc(c.weakness)}</td></tr>`;
  }
  h += `</table>

    <h3 style="margin:24px 0 12px;">Comet's Competitive Position</h3>
    <ul style="padding-left:20px; font-size:10.5pt; line-height:1.8;">
      <li><strong>Unique advantage:</strong> Strong brand identity, AI-crawler policy (llms.txt), and distinctive product naming create memorable brand signals.</li>
      <li><strong>Gap vs. VegNonVeg/Superkicks:</strong> Comet lacks a content marketing engine. Competitors have established blogs driving thousands of organic visits monthly.</li>
      <li><strong>Gap vs. Campus:</strong> Campus dominates volume keywords ("shoes under 1000", "sports shoes"). Comet should not compete on price but on "premium affordable" and lifestyle queries.</li>
      <li><strong>Opportunity:</strong> The "Indian sneaker brand" and "homegrown sneakers" keyword clusters are underserved. Comet's brand story is a natural fit.</li>
    </ul>
  </div>`;

  // ── Internal Linking Strategy ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Internal Linking Strategy</h2>
    <p style="margin-bottom:16px;">Opportunities to strengthen the internal link graph and distribute PageRank more effectively.</p>
    <table class="t">
      <tr><th>From</th><th>Link To</th><th>Rationale</th></tr>`;
  for (const l of D.internalLinking) {
    h += `<tr><td>${esc(l.from)}</td><td class="small">${esc(l.to)}</td><td>${esc(l.why)}</td></tr>`;
  }
  h += `</table>
  </div>`;

  // ── 90-Day Roadmap ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">90-Day Organic Growth Roadmap</h2>
    <p style="margin-bottom:20px;">Phased implementation plan to address audit findings and build organic growth momentum.</p>`;
  for (const phase of D.roadmap) {
    h += `<div class="roadmap-phase">
      <h3>${esc(phase.phase)} <span class="small muted">(Weeks ${phase.weeks})</span></h3>
      <ul>`;
    for (const t of phase.tasks) {
      h += `<li>${esc(t)}</li>`;
    }
    h += `</ul></div>`;
  }
  h += `</div>`;

  // ── Blog Articles Produced ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">SEO Blog Articles — Produced for This Audit</h2>
    <p style="margin-bottom:16px;">Three complete, keyword-targeted blog articles were written as part of this audit to demonstrate content strategy recommendations. Each targets a high-value informational or commercial query in the Indian sneaker market.</p>
    <table class="t">
      <tr><th>Article</th><th>Target Keyword</th><th>Intent</th><th>Word Count</th></tr>`;
  for (const a of D.blogArticles) {
    h += `<tr>
      <td><strong>${esc(a.title)}</strong><br><span class="small muted">${esc(a.description)}</span></td>
      <td>${esc(a.keyword)}</td>
      <td>${esc(a.intent)}</td>
      <td>${a.wordCount.toLocaleString()}+</td>
    </tr>`;
  }
  h += `</table>
    <div style="margin-top:20px; padding:16px; background:var(--mist); border-radius:12px; border-left:4px solid var(--accent);">
      <strong>Why blog content matters for Comet:</strong> With only 3 blog articles currently indexed, Comet has near-zero organic presence for discovery queries ("best sneakers under 5000", "Indian sneaker brands", "sneakers for college"). A competitor like VegNonVeg drives thousands of monthly organic visits through content. The 8 articles planned across Months 2–3 of the roadmap would begin establishing topical authority in the Indian sneaker vertical.
    </div>
  </div>`;

  // ── Content Calendar ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Content Calendar — 90-Day Plan</h2>
    <p style="margin-bottom:16px;">8 keyword-targeted articles planned across Months 2–3, targeting a mix of commercial and informational queries.</p>
    <table class="t">
      <tr><th>Week</th><th>Article</th><th>Target Keyword</th><th>Intent</th><th>Difficulty</th><th>Words</th><th>Status</th></tr>`;
  for (const c of D.contentCalendar) {
    const statusColor = c.status === "Published" ? "pass" : "info";
    h += `<tr>
      <td>Week ${c.week}</td>
      <td><strong>${esc(c.article)}</strong></td>
      <td class="small">${esc(c.keyword)}</td>
      <td>${esc(c.intent)}</td>
      <td>${esc(c.difficulty)}</td>
      <td>${c.wordCount.toLocaleString()}+</td>
      <td><span class="badge ${statusColor}">${esc(c.status)}</span></td>
    </tr>`;
  }
  h += `</table></div>`;

  // ── Page Size Analysis ──
  h += `<div class="page">
    <h2 style="font-size:28px; margin-bottom:16px;">Page Weight Analysis — Top 10 Heaviest Pages</h2>
    <p style="margin-bottom:16px;">Large page payloads hurt Core Web Vitals and mobile user experience. Pages above 800 KB should be optimised with lazy-loading, image format conversion, and JS deferral.</p>
    <table class="t">
      <tr><th>Page</th><th>Type</th><th>Size</th><th>Assessment</th></tr>`;
  for (const p of D.pageSizes) {
    const status = p.kb > 1000 ? "fail" : p.kb > 600 ? "warn" : "pass";
    const label = p.kb > 1000 ? "Critical" : p.kb > 600 ? "Heavy" : "OK";
    h += `<tr>
      <td class="url small">${esc(p.url || "/")}</td>
      <td>${esc(p.kind)}</td>
      <td><strong>${p.kb} KB</strong></td>
      <td><span class="badge ${status}">${label}</span></td>
    </tr>`;
  }
  h += `</table>
    <p style="margin-top:16px; font-size:9.5pt; color:var(--muted);">Note: These sizes reflect the HTML payload only, not full page load with images and scripts. Actual transfer size will be higher.</p>
  </div>`;

  // ── Disclaimer footer ──
  h += `<div class="page" style="page-break-after:avoid;">
    <h2 style="font-size:28px; margin-bottom:16px;">Methodology & Disclaimer</h2>
    <p style="margin-bottom:12px;">This audit was conducted using:</p>
    <ul style="padding-left:20px; font-size:10.5pt; line-height:1.8; margin-bottom:20px;">
      <li><strong>Web crawl:</strong> Python stdlib crawler, 40 pages sampled from sitemap on ${D.brand.crawlDate}</li>
      <li><strong>Lighthouse:</strong> Chrome Lighthouse audits on 3 representative pages (homepage, collection, product)</li>
      <li><strong>Robots.txt:</strong> Full analysis of crawl directives and AI-crawler policies</li>
      <li><strong>Sitemap analysis:</strong> XML sitemap structure with ${D.sitemap.totalURLs} declared URLs</li>
    </ul>
    <p style="font-size:9pt; color:var(--muted); border-top:1px solid var(--line); padding-top:16px;">
      <strong>Disclaimer:</strong> This is an independent educational SEO audit created for portfolio purposes. It is not commissioned by, affiliated with, or endorsed by Comet (Treqinox Private Limited) or wearcomet.com. All data was collected from publicly accessible pages. Keyword difficulty and search volume estimates are qualitative assessments; exact metrics require paid SEO tools (Ahrefs, SEMrush, etc.). Recommendations are based on established SEO best practices and may not account for business constraints unknown to the auditor.
    </p>
  </div>`;

  h += `</body></html>`;
  return h;
}

module.exports = { render };
