"""
build_xlsx.py – Comet SEO Audit spreadsheet generator
Generates a multi-tab Excel workbook with audit data.
"""
import json, os, sys
from pathlib import Path

# ── Setup ──
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = ROOT / "Comet-SEO-Audit-Data.xlsx"

try:
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
except ImportError:
    print("openpyxl not found — trying pip install")
    os.system(f"{sys.executable} -m pip install openpyxl")
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

crawl = json.loads((DATA / "crawl-comet.json").read_text(encoding="utf-8"))

# ── Styles ──
NAVY = "1B2340"
ACCENT = "FF4F2E"
HEADER_FONT = Font(name="Arial", bold=True, size=10, color="FFFFFF")
HEADER_FILL = PatternFill(start_color=NAVY, end_color=NAVY, fill_type="solid")
PASS_FILL = PatternFill(start_color="E3F5EE", end_color="E3F5EE", fill_type="solid")
WARN_FILL = PatternFill(start_color="FDF0DC", end_color="FDF0DC", fill_type="solid")
FAIL_FILL = PatternFill(start_color="FCE4E4", end_color="FCE4E4", fill_type="solid")
BODY_FONT = Font(name="Arial", size=9)
THIN_BORDER = Border(
    bottom=Side(style="thin", color="E4E7EC"),
)

def style_header(ws, row=1):
    for cell in ws[row]:
        cell.font = HEADER_FONT
        cell.fill = HEADER_FILL
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

def style_body(ws, start_row=2):
    for row in ws.iter_rows(min_row=start_row):
        for cell in row:
            cell.font = BODY_FONT
            cell.border = THIN_BORDER
            cell.alignment = Alignment(vertical="top", wrap_text=True)

def auto_width(ws, min_w=10, max_w=50):
    for col in ws.columns:
        letter = col[0].column_letter
        lengths = [len(str(c.value or "")) for c in col]
        ws.column_dimensions[letter].width = min(max(max(lengths), min_w), max_w)

wb = Workbook()

# ── Tab 1: Page-by-Page Audit ──
ws1 = wb.active
ws1.title = "Page Audit"
headers1 = ["URL", "Type", "Status", "Title", "Title Chars", "Title Status", "Meta Description", "Meta Chars", "Meta Status", "H1", "H1 Status", "H2 Count", "Boilerplate H2s", "Images", "Missing Alt", "Alt Coverage %", "Internal Links", "Words", "Schema Types", "Page Size KB"]
ws1.append(headers1)

for p in crawl["pages"]:
    title_len = len(p["title"]) if p["title"] else 0
    meta_len = len(p["meta_description"]) if p["meta_description"] else 0
    title_status = "missing" if not p["title"] else ("short" if title_len < 30 else ("long" if title_len > 60 else "good"))
    meta_status = "missing" if not p["meta_description"] else ("short" if meta_len < 70 else ("long" if meta_len > 160 else "good"))
    h1_status = "missing" if len(p["h1"]) == 0 else ("multiple" if len(p["h1"]) > 1 else "good")
    bp_h2 = len([h for h in p.get("h2_sample", []) if h in ["Recent Searches", "Trending Searches", "Cart(0)", "REGISTER TO GET NOTIFIED", "Thank you for your response."]])
    alt_cov = round(((p["images"] - p["images_missing_alt"]) / p["images"]) * 100) if p["images"] > 0 else (100 if p["status"] == 200 else 0)

    ws1.append([
        p["url"].replace("https://www.wearcomet.com", ""),
        p["kind"],
        p["status"],
        p["title"],
        title_len,
        title_status,
        p["meta_description"],
        meta_len,
        meta_status,
        "; ".join(p["h1"]),
        h1_status,
        p["h2_count"],
        bp_h2,
        p["images"],
        p["images_missing_alt"],
        alt_cov,
        p["internal_links"],
        p["words"],
        ", ".join(p["schema"]),
        round(p["bytes"] / 1024),
    ])

style_header(ws1)
# Color-code status columns
for row in ws1.iter_rows(min_row=2, min_col=6, max_col=6):
    for cell in row:
        if cell.value == "good": cell.fill = PASS_FILL
        elif cell.value == "missing": cell.fill = FAIL_FILL
        elif cell.value in ("short", "long"): cell.fill = WARN_FILL
for row in ws1.iter_rows(min_row=2, min_col=9, max_col=9):
    for cell in row:
        if cell.value == "good": cell.fill = PASS_FILL
        elif cell.value == "missing": cell.fill = FAIL_FILL
        elif cell.value in ("short", "long"): cell.fill = WARN_FILL
for row in ws1.iter_rows(min_row=2, min_col=11, max_col=11):
    for cell in row:
        if cell.value == "good": cell.fill = PASS_FILL
        elif cell.value == "missing": cell.fill = FAIL_FILL
        elif cell.value == "multiple": cell.fill = WARN_FILL
style_body(ws1)
auto_width(ws1)

# ── Tab 2: Issues Log ──
ws2 = wb.create_sheet("Issues Log")
ws2.append(["ID", "Severity", "Issue", "Description", "Recommendation"])
issues_data = [
    ["IMG-ALT", "Critical", "Massive image alt-text gaps", f"Multiple images missing alt across all pages", "Add descriptive alt text to every image"],
    ["META-EMPTY", "Critical", "Empty meta descriptions", "Multiple collection pages have no meta description", "Write 120-155 char meta descriptions for all collections"],
    ["H2-JUNK", "High", "Boilerplate H2 pollution", "Non-content H2s on every page", "Change UI elements to div/span with ARIA labels"],
    ["H1-MISS", "High", "Missing H1 on key pages", "Sitemap and blog index pages lack H1", "Add keyword-rich H1 to every indexable page"],
    ["BLOG-THIN", "High", "Only 3 blog articles", "No keyword-targeted content for discovery queries", "Publish 2-4 articles/month targeting buyer-intent queries"],
    ["META-LONG", "Medium", "Blog meta descriptions too long", "Auto-generated, exceeding 300 characters", "Manually write 120-155 char meta descriptions"],
    ["SCHEMA-BLOG", "Medium", "Missing Article schema on blogs", "No BlogPosting markup", "Add BlogPosting structured data with all required properties"],
    ["COLL-BLOAT", "Medium", "189 collections in sitemap", "Many swatch variants waste crawl budget", "noindex swatch collections or remove from sitemap"],
    ["DUP-PAGES", "Medium", "Duplicate contact pages", "/contact and /contact-us both exist", "301 redirect one to the other"],
    ["TITLE-ISSUES", "Medium", "Weak page titles", "Blog index: 'Safari', Sitemap: 'seo'", "Rewrite to be descriptive and keyword-rich"],
    ["PAGE-WEIGHT", "Low", "Heavy page payloads", "Some collections exceed 1 MB", "Lazy-load images, serve WebP/AVIF, defer JS"],
    ["PROD-429", "Low", "Product pages rate-limited", "All product crawl attempts got 429", "Use Shopify admin or GSC for product audits"],
]
for row in issues_data:
    ws2.append(row)
style_header(ws2)
for row in ws2.iter_rows(min_row=2, min_col=2, max_col=2):
    for cell in row:
        if cell.value == "Critical": cell.fill = FAIL_FILL
        elif cell.value == "High": cell.fill = PatternFill(start_color="FDEBD0", end_color="FDEBD0", fill_type="solid")
        elif cell.value == "Medium": cell.fill = WARN_FILL
        elif cell.value == "Low": cell.fill = PatternFill(start_color="D6EAF8", end_color="D6EAF8", fill_type="solid")
style_body(ws2)
auto_width(ws2)

# ── Tab 3: Technical Checklist ──
ws3 = wb.create_sheet("Technical Checklist")
ws3.append(["Item", "Status", "Notes"])
tech_items = [
    ["HTTPS enabled", "PASS", "Full HTTPS with valid certificate"],
    ["XML sitemap present", "PASS", "Sitemap at /sitemap.xml with 444 URLs"],
    ["Sitemap in robots.txt", "PASS", "Correctly declared"],
    ["robots.txt configured", "PASS", "Well-configured with sort/filter blocks"],
    ["AI crawler policy", "PASS", "AI crawlers explicitly allowed"],
    ["llms.txt present", "PASS", "Brand context file for AI search engines"],
    ["Canonical tags", "PASS", "Self-referencing canonicals on all pages"],
    ["Hreflang tags", "INFO", "No hreflang — single-language site (en-IN)"],
    ["Mobile viewport", "PASS", "Viewport meta tag present"],
    ["Schema — homepage", "PASS", "Organization, WebSite, SearchAction"],
    ["Schema — collections", "PASS", "BreadcrumbList, CollectionPage, ItemList"],
    ["Schema — articles", "FAIL", "No Article/BlogPosting schema"],
    ["Schema — products", "WARN", "Could not verify (429 rate limit)"],
    ["Image alt coverage", "FAIL", "58% of images missing alt text"],
    ["Meta descriptions", "FAIL", "Multiple pages with empty meta descriptions"],
    ["H1 tags", "WARN", "2 pages missing H1"],
    ["CLS (layout shift)", "PASS", "CLS: 0 on homepage"],
    ["Page weight", "WARN", "Avg ~600 KB; some pages >1 MB"],
    ["Console errors", "PASS", "No console errors detected"],
    ["HTTP status codes", "WARN", "200 for crawled pages, 429 for products"],
]
for row in tech_items:
    ws3.append(row)
style_header(ws3)
for row in ws3.iter_rows(min_row=2, min_col=2, max_col=2):
    for cell in row:
        if cell.value == "PASS": cell.fill = PASS_FILL
        elif cell.value == "FAIL": cell.fill = FAIL_FILL
        elif cell.value == "WARN": cell.fill = WARN_FILL
style_body(ws3)
auto_width(ws3)

# ── Tab 4: Keywords ──
ws4 = wb.create_sheet("Keyword Opportunities")
ws4.append(["Keyword", "Search Intent", "Est. Difficulty", "Current Page", "Status", "Recommended Action"])
kw_data = [
    ["sneakers for men", "Commercial", "High", "/collections/men-sneakers", "Has page", "Deepen content, add buying guide section"],
    ["sneakers for women", "Commercial", "High", "/collections/women-sneakers", "Has page", "Deepen content, add styling guide"],
    ["white sneakers", "Commercial", "Medium", "/collections/all-white-collection", "No meta desc", "Add meta description, optimise title"],
    ["best sneakers under 5000", "Informational", "Medium", "None", "No content", "Create blog article targeting this query"],
    ["sneakers for college students", "Informational", "Low", "None", "No content", "Create blog article with product links"],
    ["affordable premium sneakers India", "Commercial", "Low", "None", "No content", "Create collection or landing page"],
    ["Indian sneaker brands", "Informational", "Medium", "None", "No content", "Create listicle blog article"],
    ["black sneakers men", "Commercial", "Medium", "/collections/black-sneakers", "In sitemap", "Verify page SEO, add meta description"],
    ["casual shoes for men", "Commercial", "High", "None", "No page", "Consider blog or collection page"],
    ["running shoes India", "Commercial", "High", "None", "No page", "Lifestyle brand — target via comparison article"],
    ["comet sneakers", "Navigational", "Low", "/", "Homepage", "Ensure brand SERP coverage with sitelinks"],
    ["comet shoes review", "Informational", "Low", "None", "No content", "Create review/testimonial roundup page"],
    ["best sneakers for everyday wear", "Informational", "Medium", "None", "No content", "Create blog article"],
    ["sneaker brands in India", "Informational", "Medium", "None", "No content", "Blog article opportunity"],
    ["colourful sneakers India", "Commercial", "Low", "/collections/multi-color-collection", "Poor title", "Rename from 'Swatches X Lows' to target keyword"],
]
for row in kw_data:
    ws4.append(row)
style_header(ws4)
style_body(ws4)
auto_width(ws4)

# ── Tab 5: Sitemap Analysis ──
ws5 = wb.create_sheet("Sitemap Analysis")
ws5.append(["Category", "Count", "Notes"])
for cat, count in crawl["sitemap_counts"].items():
    notes = ""
    if cat == "collections":
        notes = "189 total — many are swatch variants that should be noindexed"
    elif cat == "products":
        notes = "220 products in sitemap"
    elif cat == "articles":
        notes = "Only 3 articles — major content gap"
    elif cat == "pages":
        notes = "30 informational pages"
    ws5.append([cat.title(), count, notes])
ws5.append(["Total", sum(crawl["sitemap_counts"].values()), ""])
style_header(ws5)
style_body(ws5)
auto_width(ws5)

# ── Tab 6: Recommendations Tracker ──
ws6 = wb.create_sheet("Recommendations Tracker")
ws6.append(["Priority", "Recommendation", "Category", "Target Page(s)", "Status", "Owner", "Due Date"])
recs = [
    ["P0", "Fix all missing image alt text", "On-Page", "All pages", "Not Started", "", ""],
    ["P0", "Write meta descriptions for empty collection pages", "On-Page", "Drops, White, Swatches, etc.", "Not Started", "", ""],
    ["P0", "Remove boilerplate H2s from theme", "Technical", "Theme template", "Not Started", "", ""],
    ["P1", "Add H1 to blog index and sitemap", "On-Page", "/blogs/comet, /pages/sitemap", "Not Started", "", ""],
    ["P1", "301 redirect duplicate contact page", "Technical", "/pages/contact-us", "Not Started", "", ""],
    ["P1", "Add BlogPosting schema to articles", "Technical", "3 blog articles", "Not Started", "", ""],
    ["P1", "Remove swatch collections from sitemap", "Technical", "~60 swatch URLs", "Not Started", "", ""],
    ["P2", "Rewrite weak page titles", "On-Page", "Blog index, Sitemap, ToS", "Not Started", "", ""],
    ["P2", "Manually write blog meta descriptions", "On-Page", "3 articles", "Not Started", "", ""],
    ["P2", "Publish 4 keyword-targeted articles", "Content", "Blog", "Not Started", "", ""],
    ["P2", "Add Product schema to product pages", "Technical", "Product pages", "Not Started", "", ""],
    ["P3", "Implement lazy-loading for images", "Technical", "All pages", "Not Started", "", ""],
    ["P3", "Convert images to WebP/AVIF", "Technical", "All pages", "Not Started", "", ""],
    ["P3", "Build internal links blog ↔ collections", "On-Page", "Blog + collections", "Not Started", "", ""],
    ["P3", "Set up rank tracking for top 20 keywords", "Analytics", "N/A", "Not Started", "", ""],
]
for row in recs:
    ws6.append(row)
style_header(ws6)
for row in ws6.iter_rows(min_row=2, min_col=1, max_col=1):
    for cell in row:
        if cell.value == "P0": cell.fill = FAIL_FILL
        elif cell.value == "P1": cell.fill = PatternFill(start_color="FDEBD0", end_color="FDEBD0", fill_type="solid")
        elif cell.value == "P2": cell.fill = WARN_FILL
        elif cell.value == "P3": cell.fill = PatternFill(start_color="D6EAF8", end_color="D6EAF8", fill_type="solid")
style_body(ws6)
auto_width(ws6)

# ── Tab 7: Content Calendar ──
ws7 = wb.create_sheet("Content Calendar")
ws7.append(["Week", "Article Title", "Target Keyword", "Search Intent", "Est. Difficulty", "Target Word Count", "Status", "Notes"])
calendar_data = [
    [6, "Best Sneakers Under ₹5,000 in India (2025 Buyer's Guide)", "best sneakers under 5000 India", "Commercial / Informational", "Medium", 1500, "Published ✓", "Full article written as audit deliverable"],
    [6, "The 7 Best Indian Sneaker Brands of 2025", "Indian sneaker brands", "Informational", "Medium", 1500, "Published ✓", "Full article written as audit deliverable"],
    [7, "Sneakers for College Students in India: What to Buy, What to Skip", "sneakers for college students India", "Informational", "Low", 1200, "Published ✓", "Full article written as audit deliverable"],
    [7, "How to Clean White Sneakers (And Keep Them Clean)", "how to clean white sneakers India", "Informational", "Low", 1000, "Planned", "Link to care page, X-Lows white colourways"],
    [9, "Best White Sneakers for Men in India 2025", "white sneakers men India", "Commercial", "Medium", 1200, "Planned", "Link to /collections/all-white-collection"],
    [9, "Comet Sneakers: An Honest Review", "comet sneakers review", "Informational", "Low", 1000, "Planned", "Testimonials, review format, trust signals"],
    [10, "Everyday Sneaker Style Guide for Indian Men", "everyday sneakers men India", "Informational", "Medium", 1500, "Planned", "Style pairings, internal links to collections"],
    [10, "Running Shoes vs Lifestyle Sneakers: What's the Difference?", "running shoes vs sneakers", "Informational", "Medium", 1200, "Planned", "Comparison article, link to Apex collection"],
]
for row in calendar_data:
    ws7.append(row)
style_header(ws7)
for row in ws7.iter_rows(min_row=2, min_col=7, max_col=7):
    for cell in row:
        if "Published" in str(cell.value): cell.fill = PASS_FILL
        elif "Planned" in str(cell.value): cell.fill = PatternFill(start_color="D6EAF8", end_color="D6EAF8", fill_type="solid")
style_body(ws7)
auto_width(ws7)

# ── Tab 8: Blog Articles ──
ws8 = wb.create_sheet("Blog Articles")
ws8.append(["#", "Article Title", "Target Keyword", "Search Intent", "Est. Word Count", "Status", "File"])
blog_data = [
    [1, "Best Sneakers Under ₹5,000 in India (2025 Buyer's Guide)", "best sneakers under 5000 India", "Commercial / Informational", "1,750+", "Published ✓", "blog-articles/01-best-sneakers-under-5000-india.md"],
    [2, "The 7 Best Indian Sneaker Brands of 2025", "Indian sneaker brands", "Informational", "1,900+", "Published ✓", "blog-articles/02-best-indian-sneaker-brands-2025.md"],
    [3, "Sneakers for College Students in India: What to Buy, What to Skip", "sneakers for college students India", "Informational", "1,600+", "Published ✓", "blog-articles/03-sneakers-for-college-students-india.md"],
]
for row in blog_data:
    ws8.append(row)
style_header(ws8)
for row in ws8.iter_rows(min_row=2, min_col=6, max_col=6):
    for cell in row:
        if "Published" in str(cell.value): cell.fill = PASS_FILL
style_body(ws8)
auto_width(ws8)

# ── Save ──
wb.save(str(OUT))
print(f"xlsx  {OUT}")
