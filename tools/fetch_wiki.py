"""One polite pass over the Wikipedia article named in every entry's `wiki` field (50 titles per request).
Gets: does it exist, where it redirects, its lead image (small), 60-day views, and the infobox first appearance.
Output: data/raw/wiki.json. Run again to fill only what is missing."""
import json, time, urllib.parse, urllib.request, collections, pathlib, re, sys
R = pathlib.Path(__file__).parent.parent; OUT = R / "data/raw/wiki.json"; OUT.parent.mkdir(exist_ok=True)
UA = {"User-Agent": "multiverse-atlas-research/0.3 (reads named articles in batches, one request at a time)"}
def api(**p):
    data = urllib.parse.urlencode({**p, "action": "query", "format": "json", "formatversion": 2, "maxlag": 5}).encode()
    for i in range(9):
        try:
            with urllib.request.urlopen(urllib.request.Request("https://en.wikipedia.org/w/api.php", data=data, headers=UA), timeout=60) as r: d = json.load(r)
            time.sleep(1.2)
            if "error" not in d: return d
            print(d["error"].get("code"), flush=True); time.sleep(8)
        except urllib.error.HTTPError as e: w = int(e.headers.get("retry-after") or 15) + 3; print("wait", w, flush=True); time.sleep(w)
        except Exception as e: print(e, flush=True); time.sleep(6)
    sys.exit("gave up")
got = json.loads(OUT.read_text()) if OUT.exists() else {}
want = set()
for f in (R / "data/parts").glob("*.json"):
    for o in json.loads(f.read_text()):
        for t in (o.get("wiki"), (o.get("name", "") + " (Marvel Cinematic Universe)") if f.name.startswith("screen") else None):
            if t: want.add(t.split("#")[0].replace("_", " ").strip())
todo = sorted(want - set(got)); print(len(want), "titles,", len(todo), "to fetch", flush=True)
for i in range(0, len(todo), 50):
    batch = todo[i:i + 50]; pages, alias = collections.defaultdict(dict), {}
    for props in ({"prop": "pageimages|pageprops", "piprop": "thumbnail|name", "pithumbsize": 330, "pilicense": "any", "pilimit": 50}, {"prop": "pageviews"}, {"prop": "revisions", "rvprop": "content", "rvslots": "main", "rvsection": 0}):
        cont = {}
        while True:
            d = api(titles="|".join(batch), redirects=1, **props, **cont).copy(); q = d.get("query", {})
            for a in q.get("normalized", []) + q.get("redirects", []): alias[a["from"]] = a["to"] + ("#" + a["tofragment"] if a.get("tofragment") else "")
            for p in q.get("pages", []):
                o = pages[p["title"]]
                if p.get("missing"): o["missing"] = True
                if "thumbnail" in p: o["img"] = p["thumbnail"]["source"]; o["file"] = p.get("pageimage")
                if "disambiguation" in p.get("pageprops", {}): o["disambig"] = True
                if p.get("pageviews"): o["views"] = sum(x or 0 for x in p["pageviews"].values())
                if p.get("revisions"):
                    m = re.search(r"\|\s*(?:debut|first_appearance|first)\s*=\s*(.+)", p["revisions"][0]["slots"]["main"]["content"]); o["debut"] = m.group(1)[:260] if m else None
            cont = d.get("continue") or {}
            if not cont: break
    for t in batch:
        x, frag = t, ""
        for _ in range(4):
            if x in alias: x, _, fr = alias[x].partition("#"); frag = fr or frag
        got[t] = {"to": x, "frag": frag, **pages.get(x, {"missing": True})}
    OUT.write_text(json.dumps(got, ensure_ascii=False)); print(min(i + 50, len(todo)), "/", len(todo), flush=True)
v = got.values(); print("missing", sum(1 for x in v if x.get("missing")), "disambig", sum(1 for x in v if x.get("disambig")), "with image", sum(1 for x in v if x.get("img")))
