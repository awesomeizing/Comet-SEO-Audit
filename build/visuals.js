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

// ── 05 Keyword Strategy Map ──
const intentColors = { Commercial: "#0F7B5A", Informational: "#1F4FD1", Navigational: "#A15C00" };
sheets.push({ key: "05-keyword-strategy", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Keyword Opportunity Map</h1>
  <div class="sub">${D.keywords.length} target keywords identified across 3 intent types</div>
  <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px; margin-top:28px;">
    <div>
      <div style="font:700 11px Inter; letter-spacing:.1em; text-transform:uppercase; color:var(--pass); margin-bottom:12px; border-bottom:2px solid var(--pass); padding-bottom:6px;">Commercial (${D.keywords.filter(k=>k.intent==="Commercial").length})</div>
      ${D.keywords.filter(k=>k.intent==="Commercial").map(k=>`<div style="padding:8px 10px; background:#f4f9f7; border-radius:8px; margin-bottom:8px; font-size:14px; border-left:3px solid var(--pass);"><strong>${esc(k.keyword)}</strong><br><span style="font-size:11px; color:var(--muted);">${esc(k.difficulty)} difficulty · ${esc(k.page.substring(0,30))}</span></div>`).join("")}
    </div>
    <div>
      <div style="font:700 11px Inter; letter-spacing:.1em; text-transform:uppercase; color:var(--info); margin-bottom:12px; border-bottom:2px solid var(--info); padding-bottom:6px;">Informational (${D.keywords.filter(k=>k.intent==="Informational").length})</div>
      ${D.keywords.filter(k=>k.intent==="Informational").map(k=>`<div style="padding:8px 10px; background:#f0f4ff; border-radius:8px; margin-bottom:8px; font-size:14px; border-left:3px solid var(--info);"><strong>${esc(k.keyword)}</strong><br><span style="font-size:11px; color:var(--muted);">${esc(k.difficulty)} difficulty · ${esc(k.status.substring(0,30))}</span></div>`).join("")}
    </div>
    <div>
      <div style="font:700 11px Inter; letter-spacing:.1em; text-transform:uppercase; color:var(--warn); margin-bottom:12px; border-bottom:2px solid var(--warn); padding-bottom:6px;">Navigational (${D.keywords.filter(k=>k.intent==="Navigational").length})</div>
      ${D.keywords.filter(k=>k.intent==="Navigational").map(k=>`<div style="padding:8px 10px; background:#fffbf0; border-radius:8px; margin-bottom:8px; font-size:14px; border-left:3px solid var(--warn);"><strong>${esc(k.keyword)}</strong><br><span style="font-size:11px; color:var(--muted);">${esc(k.difficulty)} difficulty</span></div>`).join("")}
    </div>
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com · ${D.brand.crawlDate}</span></div>
`});

// ── 06 Competitor Comparison ──
sheets.push({ key: "06-competitor-landscape", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Competitor SEO Landscape</h1>
  <div class="sub">India's sneaker e-commerce SEO positioning</div>
  <div style="margin-top:28px; display:grid; gap:16px;">
    ${D.competitors.map(c => `<div style="display:grid; grid-template-columns:200px 1fr 1fr; gap:20px; padding:20px; background:var(--mist); border-radius:14px; align-items:center;">
      <div>
        <div style="font:700 20px 'Space Grotesk'; color:var(--navy);">${esc(c.name)}</div>
        <div style="font-size:11px; color:var(--muted); margin-top:4px;">${esc(c.domain)}</div>
      </div>
      <div>
        <div style="font:700 9px Inter; letter-spacing:.1em; text-transform:uppercase; color:var(--pass); margin-bottom:4px;">Strength</div>
        <div style="font-size:13px;">${esc(c.strength)}</div>
      </div>
      <div>
        <div style="font:700 9px Inter; letter-spacing:.1em; text-transform:uppercase; color:var(--warn); margin-bottom:4px;">Gap / Weakness</div>
        <div style="font-size:13px;">${esc(c.weakness)}</div>
      </div>
    </div>`).join("")}
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

// ── 07 Blog Content Strategy ──
sheets.push({ key: "07-blog-content-strategy", html: `
  <div class="kicker">COMET SEO AUDIT</div>
  <h1>Blog Content Strategy</h1>
  <div class="sub">3 articles written + 5 planned for 90-day roadmap</div>
  <div style="margin-top:24px;">
    ${D.blogArticles.map((a, i) => `<div style="display:grid; grid-template-columns:60px 1fr auto; gap:16px; padding:16px 0; border-bottom:1px solid var(--line); align-items:start;">
      <div style="width:50px; height:50px; border-radius:12px; background:var(--accent); display:flex; align-items:center; justify-content:center; font:700 20px 'Space Grotesk'; color:#fff;">${i+1}</div>
      <div>
        <div style="font:700 15px 'Space Grotesk'; color:var(--navy); margin-bottom:4px;">${esc(a.title)}</div>
        <div style="font-size:12px; color:var(--muted); margin-bottom:6px;">${esc(a.description)}</div>
        <div style="font-size:11px;"><span style="background:var(--sky); padding:2px 8px; border-radius:4px; color:var(--navy); font-weight:600;">${esc(a.keyword)}</span></div>
      </div>
      <div style="text-align:right;">
        <div style="font:700 24px 'Space Grotesk'; color:var(--accent);">${a.wordCount.toLocaleString()}+</div>
        <div style="font-size:10px; color:var(--muted);">words</div>
        <div style="margin-top:6px;"><span class="badge pass">Published</span></div>
      </div>
    </div>`).join("")}
  </div>
  <div class="foot"><span>Independent educational audit · not affiliated with Comet</span><span>wearcomet.com</span></div>
`});

module.exports = { sheets };
