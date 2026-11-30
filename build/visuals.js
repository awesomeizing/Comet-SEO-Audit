// ───────────────────────────────────────────────────────────────
// visuals.js  –  Standalone visual sheets rendered to PNG
// ───────────────────────────────────────────────────────────────
"use strict";
const D = require("./data");

const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const scoreClass = (s) => s >= 0.9 ? "green" : s >= 0.5 ? "orange" : "red";

const sheets = [];

// ── 01 SEO Score Dashboard ──
sheets.push({ key: "01-seo-score-dashboard", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Lighthouse SEO Scores</h1>
  <div class="sub">wearcomet.com · Crawled ${D.brand.crawlDate}</div>
  <div class="score-grid" style="margin-top:32px;">
    <div class="score-card">
      <div class="score-ring ${scoreClass(D.lighthouse.home.seo)}">${Math.round(D.lighthouse.home.seo * 100)}</div>
      <div class="label">Homepage SEO</div>
    </div>
    <div class="score-card">
      <div class="score-ring ${scoreClass(D.lighthouse.home.accessibility)}">${Math.round(D.lighthouse.home.accessibility * 100)}</div>
      <div class="label">Accessibility</div>
    </div>
    <div class="score-card">
      <div class="score-ring ${scoreClass(D.lighthouse.home.bestPractices)}">${Math.round(D.lighthouse.home.bestPractices * 100)}</div>
      <div class="label">Best Practices</div>
    </div>
    <div class="score-card">
      <div class="score-ring ${scoreClass(D.lighthouse.collection.seo)}">${Math.round(D.lighthouse.collection.seo * 100)}</div>
      <div class="label">Collection SEO</div>
    </div>
  </div>
  <div class="stat-row" style="margin-top:24px;">
    <div class="stat-box"><div class="num">${D.stats.pagesCrawled}</div><div class="lbl">Pages Crawled</div></div>
    <div class="stat-box"><div class="num">${D.sitemap.totalURLs}</div><div class="lbl">Sitemap URLs</div></div>
    <div class="stat-box"><div class="num">${D.stats.altCoverageOverall}%</div><div class="lbl">Image Alt Coverage</div></div>
    <div class="stat-box"><div class="num">${D.issues.length}</div><div class="lbl">Issues Found</div></div>
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

// ── 02 Issues Severity Breakdown ──
const sevCounts = { critical: 0, high: 0, medium: 0, low: 0 };
D.issues.forEach(i => sevCounts[i.severity]++);
sheets.push({ key: "02-issues-breakdown", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Issues by Severity</h1>
  <div class="sub">${D.issues.length} total issues identified across ${D.stats.pagesCrawled} pages</div>
  <div class="stat-row" style="margin-top:32px;">
    <div class="stat-box" style="border-left:4px solid var(--critical);"><div class="num" style="color:var(--critical);">${sevCounts.critical}</div><div class="lbl">Critical</div></div>
    <div class="stat-box" style="border-left:4px solid var(--high);"><div class="num" style="color:var(--high);">${sevCounts.high}</div><div class="lbl">High</div></div>
    <div class="stat-box" style="border-left:4px solid var(--medium);"><div class="num" style="color:#b8860b;">${sevCounts.medium}</div><div class="lbl">Medium</div></div>
    <div class="stat-box" style="border-left:4px solid var(--low);"><div class="num" style="color:var(--low);">${sevCounts.low}</div><div class="lbl">Low</div></div>
  </div>
  <div style="margin-top:28px;">
  ${D.issues.map(i => `<div class="issue-row"><div><span class="sev ${i.severity}">${i.severity}</span></div><div><strong>${esc(i.title)}</strong></div></div>`).join("")}
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

// ── 03 Technical SEO Checklist ──
sheets.push({ key: "03-technical-checklist", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Technical SEO Checklist</h1>
  <div class="sub">Core technical SEO elements assessment</div>
  <ul class="checklist" style="margin-top:28px;">
    ${D.techChecklist.map(c => `<li><span class="badge ${c.status}">${c.status}</span> <div><strong>${esc(c.item)}</strong><br><span class="small muted">${esc(c.note)}</span></div></li>`).join("")}
  </ul>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

// ── 04 90-Day Roadmap ──
sheets.push({ key: "04-roadmap", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>90-Day Organic Growth Roadmap</h1>
  <div class="sub">Phased implementation plan</div>
  <div style="margin-top:28px;">
    ${D.roadmap.map(phase => `<div class="roadmap-phase"><h3>${esc(phase.phase)} <span class="small muted">(Weeks ${phase.weeks})</span></h3><ul>${phase.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

module.exports = { sheets };
