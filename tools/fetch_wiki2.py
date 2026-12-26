"""Second look for people without a picture: other article titles (data/pic-titles.json) and, when an article has no lead image,
the file named in its infobox. Output data/raw/wiki2.json: id -> {page, file, img}. One request at a time."""
import json, re, pathlib, sys
R = pathlib.Path(__file__).parent.parent; src = (R / "tools/fetch_wiki.py").read_text(); exec(src[:src.index("got = json.loads")].replace("__file__", repr(str(R / "tools/fetch_wiki.py"))))
W = json.loads(OUT.read_text()); T = json.loads((R / "data/pic-titles.json").read_text()); db = json.loads((R / "src/data/db.json").read_text()); norm = lambda t: (t or "").split("#")[0].replace("_", " ").strip()
want = {k: list(v) for k, v in T.items()}
for o in db["characters"]:
    w = W.get(norm(o.get("wiki")))
    if w and not w.get("img") and not w.get("missing") and not w.get("disambig") and not w.get("frag"): want.setdefault(o["id"], []).append(norm(o["wiki"]))
titles = sorted({t for v in want.values() for t in v}); info, alias = {}, {}
for i in range(0, len(titles), 40):
    q = api(titles="|".join(titles[i:i + 40]), redirects=1, prop="pageimages|pageprops|revisions", piprop="thumbnail|name", pithumbsize=330, pilicense="any", pilimit=50, rvprop="content", rvslots="main", rvsection=0)["query"]
    for a in q.get("normalized", []) + q.get("redirects", []): alias[a["from"]] = None if a.get("tofragment") else a["to"]
    for p in q["pages"]:
        if p.get("missing") or "disambiguation" in p.get("pageprops", {}): continue
        d = {"page": p["title"]}; 
        if "thumbnail" in p: d.update(img=p["thumbnail"]["source"], file=p.get("pageimage"))
        elif p.get("revisions"):
            m = re.search(r"\|\s*(?:image|Image)\s*=\s*(?:\[\[)?(?:File:|Image:)?\s*([^|\]\n<{]+?\.(?:jpe?g|png|gif|webp))", p["revisions"][0]["slots"]["main"]["content"], re.I)
            if m: d["file"] = m.group(1).strip()
        info[p["title"]] = d
    print(min(i + 40, len(titles)), "/", len(titles), flush=True)
need = sorted({d["file"] for d in info.values() if d.get("file") and not d.get("img")}); urls = {}
for i in range(0, len(need), 40):
    q = api(titles="|".join("File:" + f for f in need[i:i + 40]), prop="imageinfo", iiprop="url", iiurlwidth=330)["query"]; back = {a["to"]: a["from"] for a in q.get("normalized", [])}
    for p in q["pages"]:
        if p.get("imageinfo"): urls[back.get(p["title"], p["title"])[5:]] = p["imageinfo"][0].get("thumburl") or p["imageinfo"][0]["url"]
out = {}
for k, v in want.items():
    for t in v:
        x = t
        for _ in range(3):
            if x in alias: x = alias[x]
        d = info.get(x)
        if d and (d.get("img") or urls.get(d.get("file"))): out[k] = {"page": d["page"], "file": d["file"], "img": d.get("img") or urls[d["file"]]}; break
(R / "data/raw/wiki2.json").write_text(json.dumps(out, ensure_ascii=False)); print(len(out), "found; still none:", [k for k in want if k not in out])
