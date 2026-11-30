"""Polite public crawler for the SEO audit (standard library only).
Reads sitemaps, then fetches a sample of pages and extracts on-page SEO elements.
Usage: py -3.14 crawl.py <domain> <out.json> [max_pages]
Only public pages listed in the site's own sitemap are fetched, ~1 request/second."""
import json
import re
import sys
import time
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urlparse

UA = "Mozilla/5.0 (compatible; portfolio-seo-audit/1.0; student project)"
DELAY = 1.0


def get(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-IN,en;q=0.9"})
    t = time.time()
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = r.read()
            return {"status": r.status, "url": r.geturl(), "bytes": len(body), "secs": round(time.time() - t, 2), "text": body.decode("utf-8", "replace")}
    except urllib.error.HTTPError as e:
        return {"status": e.code, "url": url, "bytes": 0, "secs": round(time.time() - t, 2), "text": ""}
    except Exception as e:  # network errors are recorded, not fatal
        return {"status": 0, "url": url, "bytes": 0, "secs": 0, "text": "", "error": str(e)[:120]}
    finally:
        time.sleep(DELAY)


def locs(xml):
    return re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml)


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title, self.in_title = "", False
        self.meta, self.links, self.h, self.imgs, self.jsonld = {}, [], {"h1": [], "h2": [], "h3": []}, [], []
        self.canon, self.hreflang, self._h, self._script, self._skip = None, [], None, False, 0
        self.text = []

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            k = (a.get("name") or a.get("property") or "").lower()
            if k:
                self.meta[k] = a.get("content", "")
        elif tag == "link":
            rel = (a.get("rel") or "").lower()
            if rel == "canonical":
                self.canon = a.get("href")
            if rel == "alternate" and a.get("hreflang"):
                self.hreflang.append(a.get("hreflang"))
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "img":
            self.imgs.append(a.get("alt"))
        elif tag in self.h:
            self._h = tag
            self.h[tag].append("")
        elif tag == "script":
            self._script = (a.get("type") or "") == "application/ld+json"
            self._skip += 1
        elif tag in ("style", "noscript", "svg"):
            self._skip += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == self._h:
            self._h = None
        elif tag == "script":
            self._script = False
            self._skip = max(0, self._skip - 1)
        elif tag in ("style", "noscript", "svg"):
            self._skip = max(0, self._skip - 1)

    def handle_data(self, d):
        if self.in_title:
            self.title += d
        if self._script:
            self.jsonld.append(d)
        if self._h:
            self.h[self._h][-1] += d
        if not self._skip and d.strip():
            self.text.append(d.strip())


def schema_types(blocks):
    types = []
    for b in blocks:
        try:
            data = json.loads(b)
        except Exception:
            types.append("INVALID_JSONLD")
            continue
        stack = data if isinstance(data, list) else [data]
        while stack:
            x = stack.pop()
            if isinstance(x, dict):
                t = x.get("@type")
                if t:
                    types += t if isinstance(t, list) else [t]
                stack += [v for v in x.values() if isinstance(v, (dict, list))]
            elif isinstance(x, list):
                stack += x
    return sorted(set(types))


def analyse(url, kind):
    r = get(url)
    p = Page()
    try:
        p.feed(r["text"])
    except Exception:
        pass
    host = urlparse(url).netloc
    internal = [l for l in p.links if l.startswith("/") or host in l]
    words = len(re.findall(r"\w+", " ".join(p.text)))
    return {
        "kind": kind, "url": url, "status": r["status"], "final_url": r["url"], "bytes": r["bytes"], "secs": r["secs"],
        "title": re.sub(r"\s+", " ", p.title).strip(), "meta_description": p.meta.get("description", ""), "robots": p.meta.get("robots", ""),
        "og_title": p.meta.get("og:title", ""), "canonical": p.canon, "hreflang": sorted(set(p.hreflang)),
        "h1": [re.sub(r"\s+", " ", x).strip() for x in p.h["h1"]], "h2_count": len(p.h["h2"]), "h2_sample": [re.sub(r"\s+", " ", x).strip() for x in p.h["h2"][:8]],
        "images": len(p.imgs), "images_missing_alt": sum(1 for a in p.imgs if a is None or not a.strip()),
        "internal_links": len(internal), "words": words, "schema": schema_types(p.jsonld),
    }


def main(domain, out, max_pages=40):
    base = f"https://{domain}"
    res = {"domain": domain, "crawled": time.strftime("%Y-%m-%d"), "robots": get(base + "/robots.txt")["text"][:6000]}
    idx = get(base + "/sitemap.xml")
    res["sitemap_status"] = idx["status"]
    groups = {}
    for sm in locs(idx["text"]):
        kind = next((k for k in ("products", "collections", "pages", "blogs", "articles", "agentic") if k in sm), "other")
        urls = locs(get(sm.replace("&amp;", "&"))["text"])
        groups.setdefault(kind, []).extend(u for u in urls if u.startswith("http"))
    res["sitemap_counts"] = {k: len(v) for k, v in groups.items()}
    res["sitemap_urls"] = {k: v[:400] for k, v in groups.items()}
    sample = [(base + "/", "home")]
    plan = {"collections": 10, "products": 12, "pages": 6, "articles": 8, "blogs": 2}
    for kind, n in plan.items():
        sample += [(u, kind) for u in groups.get(kind, [])[:n]]
    sample = sample[:max_pages]
    res["pages"] = []
    for u, kind in sample:
        res["pages"].append(analyse(u, kind))
        print(f"{kind:11s} {res['pages'][-1]['status']} {u[:90]}", flush=True)
    json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("saved", out, res["sitemap_counts"])


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 40)
