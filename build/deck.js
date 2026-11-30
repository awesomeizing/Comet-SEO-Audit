// ───────────────────────────────────────────────────────────────
// deck.js  –  Comet SEO Audit PPTX case study presentation
// ───────────────────────────────────────────────────────────────
"use strict";
const fs = require("fs");
const path = require("path");
const PptxGenJS = require("pptxgenjs");
const { applyTheme } = require("./apply_theme");
const D = require("./data");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "Comet-SEO-Audit-Deck.pptx");

// ── Theme ──
const NAVY = "1B2340";
const ACCENT = "FF4F2E";
const WHITE = "FFFFFF";
const MIST = "F4F6F9";
const MUTED = "6B7280";
const PASS = "0F7B5A";
const WARN = "A15C00";
const FAIL = "C0392B";

const THEME = {
  name: "Comet SEO Audit",
  colors: { dk1: NAVY, lt1: WHITE, dk2: "3B4150", lt2: MIST, accent1: ACCENT, accent2: "1F4FD1", accent3: PASS, accent4: WARN, accent5: "6A35D4", accent6: "E67E22", hlink: "1F4FD1", folHlink: "6A35D4" },
};

const pres = new PptxGenJS();
pres.author = "SEO Audit";
pres.title = "Comet SEO Audit – Case Study";
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };

function addSlide(opts = {}) {
  const s = pres.addSlide();
  if (opts.bg) s.background = { color: opts.bg };
  // footer
  if (!opts.noFooter) {
    s.addText("Independent educational SEO audit · not affiliated with Comet", { x: 0.5, y: 7.0, w: 9, h: 0.3, fontSize: 7, color: MUTED, fontFace: "Arial" });
  }
  return s;
}

// ── Slide 1: Title ──
let s = addSlide({ bg: NAVY, noFooter: true });
s.addText("SEO AUDIT", { x: 0.8, y: 1.5, w: 8, h: 0.4, fontSize: 14, color: ACCENT, fontFace: "Arial", bold: true, letterSpacing: 6 });
s.addText("Comet (wearcomet.com)", { x: 0.8, y: 2.1, w: 11, h: 1.0, fontSize: 40, color: WHITE, fontFace: "Arial", bold: true });
s.addText("Comprehensive SEO audit for India's homegrown D2C sneaker brand", { x: 0.8, y: 3.2, w: 10, h: 0.5, fontSize: 16, color: "A0A8C4", fontFace: "Arial" });
s.addText(`Platform: Shopify  |  Crawl date: ${D.brand.crawlDate}  |  Pages analysed: ${D.stats.pagesCrawled}`, { x: 0.8, y: 5.5, w: 10, h: 0.3, fontSize: 11, color: "7A83A3", fontFace: "Arial" });

// ── Slide 2: Executive Summary ──
s = addSlide();
s.addText("Executive Summary", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
const summaryItems = [
  { label: "Lighthouse SEO", value: `${Math.round(D.lighthouse.home.seo * 100)}/100`, color: PASS },
  { label: "Image Alt Coverage", value: `${D.stats.altCoverageOverall}%`, color: FAIL },
  { label: "Pages Missing Meta", value: `${D.stats.pagesWithEmptyMeta}`, color: WARN },
  { label: "Total Issues", value: `${D.issues.length}`, color: ACCENT },
];
summaryItems.forEach((item, i) => {
  const x = 0.5 + i * 3.0;
  s.addShape(pres.ShapeType.roundRect, { x, y: 1.2, w: 2.7, h: 1.4, fill: { color: MIST }, rectRadius: 0.15 });
  s.addText(item.value, { x, y: 1.3, w: 2.7, h: 0.8, fontSize: 32, color: item.color, fontFace: "Arial", bold: true, align: "center" });
  s.addText(item.label, { x, y: 2.1, w: 2.7, h: 0.4, fontSize: 10, color: MUTED, fontFace: "Arial", bold: true, align: "center" });
});

const findings = [
  "Strong technical foundation: HTTPS, robots.txt, canonical tags, XML sitemap all configured correctly",
  `Critical image alt gap: ${D.stats.totalMissingAlt} of ${D.stats.totalImages} images (${100-D.stats.altCoverageOverall}%) missing alt text`,
  `${D.stats.pagesWithEmptyMeta} pages with empty meta descriptions including key collection pages`,
  "Only 3 blog articles — no content targets discovery queries",
  "189 collections in sitemap; many are internal swatch variants wasting crawl budget",
];
findings.forEach((f, i) => {
  s.addText(`•  ${f}`, { x: 0.6, y: 3.0 + i * 0.65, w: 11.5, h: 0.55, fontSize: 12, color: NAVY, fontFace: "Arial", valign: "top" });
});

// ── Slide 3: Lighthouse Scores ──
s = addSlide();
s.addText("Lighthouse Audit Scores", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
const lhData = [
  { label: "Homepage", seo: D.lighthouse.home.seo, a11y: D.lighthouse.home.accessibility, bp: D.lighthouse.home.bestPractices },
  { label: "Collection", seo: D.lighthouse.collection.seo, a11y: D.lighthouse.collection.accessibility, bp: D.lighthouse.collection.bestPractices },
  { label: "Product", seo: D.lighthouse.product.seo, a11y: D.lighthouse.product.accessibility, bp: D.lighthouse.product.bestPractices },
];
// Headers
["Page", "SEO", "Accessibility", "Best Practices"].forEach((hdr, i) => {
  s.addText(hdr, { x: 0.5 + i * 3.0, y: 1.3, w: 2.8, h: 0.4, fontSize: 10, color: MUTED, fontFace: "Arial", bold: true });
});
lhData.forEach((row, ri) => {
  const y = 1.9 + ri * 1.2;
  s.addText(row.label, { x: 0.5, y, w: 2.8, h: 0.8, fontSize: 16, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  [row.seo, row.a11y, row.bp].forEach((score, ci) => {
    const val = Math.round(score * 100);
    const clr = val >= 90 ? PASS : val >= 50 ? WARN : FAIL;
    s.addShape(pres.ShapeType.roundRect, { x: 3.5 + ci * 3.0, y, w: 2.5, h: 0.8, fill: { color: MIST }, rectRadius: 0.1 });
    s.addText(`${val}`, { x: 3.5 + ci * 3.0, y, w: 2.5, h: 0.8, fontSize: 28, color: clr, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  });
});

// ── Slide 4: Technical SEO ──
s = addSlide();
s.addText("Technical SEO Overview", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
const techRows = D.techChecklist.slice(0, 12);
techRows.forEach((item, i) => {
  const y = 1.1 + i * 0.45;
  const statusColor = item.status === "pass" ? PASS : item.status === "fail" ? FAIL : item.status === "warn" ? WARN : "1F4FD1";
  s.addText(item.status.toUpperCase(), { x: 0.5, y, w: 0.8, h: 0.35, fontSize: 7, color: WHITE, fontFace: "Arial", bold: true, align: "center", valign: "middle", fill: { color: statusColor }, rectRadius: 0.05, shape: pres.ShapeType.roundRect });
  s.addText(item.item, { x: 1.5, y, w: 4, h: 0.35, fontSize: 11, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addText(item.note, { x: 5.6, y, w: 7, h: 0.35, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "middle" });
});

// ── Slide 5: Issues Summary ──
s = addSlide();
s.addText("Issues & Recommendations", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
D.issues.slice(0, 8).forEach((issue, i) => {
  const y = 1.1 + i * 0.72;
  const sevColor = issue.severity === "critical" ? FAIL : issue.severity === "high" ? "E67E22" : issue.severity === "medium" ? "D4AC0D" : "3498DB";
  s.addText(issue.severity.toUpperCase(), { x: 0.5, y, w: 1.0, h: 0.3, fontSize: 7, color: WHITE, fontFace: "Arial", bold: true, align: "center", valign: "middle", fill: { color: sevColor }, rectRadius: 0.05, shape: pres.ShapeType.roundRect });
  s.addText(issue.title, { x: 1.7, y, w: 10.5, h: 0.3, fontSize: 12, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addText(issue.rec.substring(0, 150) + (issue.rec.length > 150 ? "…" : ""), { x: 1.7, y: y + 0.3, w: 10.5, h: 0.35, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "top" });
});

// ── Slide 6: Issues cont'd ──
if (D.issues.length > 8) {
  s = addSlide();
  s.addText("Issues & Recommendations (cont.)", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
  D.issues.slice(8).forEach((issue, i) => {
    const y = 1.1 + i * 0.72;
    const sevColor = issue.severity === "critical" ? FAIL : issue.severity === "high" ? "E67E22" : issue.severity === "medium" ? "D4AC0D" : "3498DB";
    s.addText(issue.severity.toUpperCase(), { x: 0.5, y, w: 1.0, h: 0.3, fontSize: 7, color: WHITE, fontFace: "Arial", bold: true, align: "center", valign: "middle", fill: { color: sevColor }, rectRadius: 0.05, shape: pres.ShapeType.roundRect });
    s.addText(issue.title, { x: 1.7, y, w: 10.5, h: 0.3, fontSize: 12, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
    s.addText(issue.rec.substring(0, 150) + (issue.rec.length > 150 ? "…" : ""), { x: 1.7, y: y + 0.3, w: 10.5, h: 0.35, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "top" });
  });
}

// ── Slide 7: Meta Title Recommendations ──
s = addSlide();
s.addText("Meta Title Recommendations", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
D.metaRecs.slice(0, 6).forEach((m, i) => {
  const y = 1.1 + i * 0.95;
  s.addText(m.page, { x: 0.5, y, w: 2.5, h: 0.35, fontSize: 11, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addShape(pres.ShapeType.roundRect, { x: 3.2, y, w: 4.5, h: 0.4, fill: { color: "FCE4E4" }, rectRadius: 0.05 });
  s.addText(m.current.substring(0, 60), { x: 3.3, y, w: 4.3, h: 0.4, fontSize: 8, color: FAIL, fontFace: "Arial", valign: "middle" });
  s.addShape(pres.ShapeType.roundRect, { x: 7.9, y, w: 4.5, h: 0.4, fill: { color: "E3F5EE" }, rectRadius: 0.05 });
  s.addText(m.recommended.substring(0, 60), { x: 8.0, y, w: 4.3, h: 0.4, fontSize: 8, color: PASS, fontFace: "Arial", valign: "middle" });
  s.addText(m.note, { x: 3.2, y: y + 0.42, w: 9.2, h: 0.35, fontSize: 8, color: MUTED, fontFace: "Arial", valign: "top" });
});

// ── Slide 8: Keyword Opportunities ──
s = addSlide();
s.addText("Keyword Opportunities", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
// Headers
["Keyword", "Intent", "Difficulty", "Status"].forEach((hdr, i) => {
  const widths = [3.5, 1.5, 1.5, 5.5];
  const xs = [0.5, 4.0, 5.5, 7.0];
  s.addText(hdr, { x: xs[i], y: 1.0, w: widths[i], h: 0.3, fontSize: 8, color: MUTED, fontFace: "Arial", bold: true });
});
D.keywords.slice(0, 12).forEach((k, i) => {
  const y = 1.4 + i * 0.42;
  s.addText(k.keyword, { x: 0.5, y, w: 3.5, h: 0.35, fontSize: 10, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addText(k.intent, { x: 4.0, y, w: 1.5, h: 0.35, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "middle" });
  s.addText(k.difficulty, { x: 5.5, y, w: 1.5, h: 0.35, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "middle" });
  s.addText(k.status, { x: 7.0, y, w: 5.5, h: 0.35, fontSize: 8, color: MUTED, fontFace: "Arial", valign: "middle" });
});

// ── Slide 9: Competitor Landscape ──
s = addSlide();
s.addText("Competitor SEO Landscape", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
D.competitors.forEach((c, i) => {
  const y = 1.2 + i * 1.4;
  s.addShape(pres.ShapeType.roundRect, { x: 0.5, y, w: 11.5, h: 1.2, fill: { color: MIST }, rectRadius: 0.1 });
  s.addText(c.name, { x: 0.7, y: y + 0.05, w: 2, h: 0.4, fontSize: 16, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addText(c.domain, { x: 0.7, y: y + 0.4, w: 2, h: 0.3, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "middle" });
  s.addText(`Strength: ${c.strength}`, { x: 2.8, y: y + 0.1, w: 9, h: 0.4, fontSize: 10, color: PASS, fontFace: "Arial", valign: "middle" });
  s.addText(`Gap: ${c.weakness}`, { x: 2.8, y: y + 0.6, w: 9, h: 0.4, fontSize: 10, color: WARN, fontFace: "Arial", valign: "middle" });
});

// ── Slide 10: 90-Day Roadmap ──
s = addSlide();
s.addText("90-Day Organic Growth Roadmap", { x: 0.5, y: 0.3, w: 10, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
D.roadmap.forEach((phase, pi) => {
  const x = 0.5 + pi * 4.0;
  s.addShape(pres.ShapeType.roundRect, { x, y: 1.1, w: 3.7, h: 0.6, fill: { color: NAVY }, rectRadius: 0.1 });
  s.addText(phase.phase, { x, y: 1.1, w: 3.7, h: 0.6, fontSize: 12, color: WHITE, fontFace: "Arial", bold: true, align: "center", valign: "middle" });
  phase.tasks.forEach((t, ti) => {
    s.addText(`•  ${t.substring(0, 65)}${t.length > 65 ? "…" : ""}`, { x: x + 0.1, y: 1.9 + ti * 0.55, w: 3.5, h: 0.5, fontSize: 8.5, color: NAVY, fontFace: "Arial", valign: "top" });
  });
});

// ── Slide 11: Internal Linking ──
s = addSlide();
s.addText("Internal Linking Strategy", { x: 0.5, y: 0.3, w: 8, h: 0.6, fontSize: 28, color: NAVY, fontFace: "Arial", bold: true });
D.internalLinking.forEach((l, i) => {
  const y = 1.2 + i * 1.1;
  s.addShape(pres.ShapeType.roundRect, { x: 0.5, y, w: 11.5, h: 0.9, fill: { color: MIST }, rectRadius: 0.1 });
  s.addText(l.from, { x: 0.7, y, w: 3, h: 0.45, fontSize: 11, color: NAVY, fontFace: "Arial", bold: true, valign: "middle" });
  s.addText("→  " + l.to, { x: 3.8, y, w: 4.5, h: 0.45, fontSize: 9, color: ACCENT, fontFace: "Arial", valign: "middle" });
  s.addText(l.why, { x: 0.7, y: y + 0.45, w: 11, h: 0.4, fontSize: 9, color: MUTED, fontFace: "Arial", valign: "top" });
});

// ── Slide 12: Thank You ──
s = addSlide({ bg: NAVY, noFooter: true });
s.addText("Thank You", { x: 0.5, y: 2.0, w: 12, h: 1.2, fontSize: 48, color: WHITE, fontFace: "Arial", bold: true, align: "center" });
s.addText("Comet SEO Audit — Case Study Presentation", { x: 0.5, y: 3.5, w: 12, h: 0.5, fontSize: 16, color: "A0A8C4", fontFace: "Arial", align: "center" });
s.addText("Independent educational audit · not affiliated with or commissioned by Comet (Treqinox Pvt Ltd)", { x: 0.5, y: 6.0, w: 12, h: 0.3, fontSize: 9, color: "7A83A3", fontFace: "Arial", align: "center" });

// ── Write ──
(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("deck", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
