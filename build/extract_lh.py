import json, os
os.chdir(os.path.join(os.path.dirname(__file__), "..", "data"))
for label, path in [("HOME","lighthouse-home/report.json"),("COLLECTION","lighthouse-collection/report.json"),("PRODUCT","lighthouse-product/report.json")]:
    d = json.load(open(path))
    a = d.get("audits", {})
    cats = d.get("categories", {})
    print(f"=== {label} ===")
    print(f"  url: {d.get('requestedUrl','?')} -> {d.get('finalUrl','?')}")
    for k, v in cats.items():
        print(f"  CAT {k}: {v.get('score','?')}")
    for k in ["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index","interactive","server-response-time","render-blocking-resources","unused-css-rules","unused-javascript","image-alt","document-title","meta-description","link-text","is-crawlable","robots-txt","canonical","hreflang","structured-data","is-on-https","redirects-http","viewport","http-status-code","font-size","tap-targets"]:
        if k in a:
            sc = a[k].get("score", "?")
            dv = a[k].get("displayValue", "")
            print(f"  {k}: score={sc} {dv}")
    print()
