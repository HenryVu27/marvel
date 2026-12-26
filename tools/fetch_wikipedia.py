"""Raw material for the roster: English Wikipedia articles in the Marvel character, team, place and object
categories, with their views over the last 60 days. One request at a time, waits when asked to.
Output: data/raw/wiki_pages.json (not in git)."""
import json, time, urllib.parse, urllib.request, collections, pathlib
UA = {"User-Agent": "multiverse-atlas-research/0.2 (reads category lists, one request at a time)"}
API = "https://en.wikipedia.org/w/api.php"
OUT = pathlib.Path(__file__).parent.parent / "data/raw"
def api(**p):
    url = API + "?" + urllib.parse.urlencode({**p, "format": "json", "formatversion": 2, "maxlag": 5})
    for i in range(8):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r: d = json.load(r)
            time.sleep(0.6)
            if "error" not in d: return d
            time.sleep(6)
        except urllib.error.HTTPError as e: time.sleep(int(e.headers.get("retry-after") or 10) + 2)
        except Exception: time.sleep(5)
    print("FAILED", p, flush=True); return {}
KEEP = ("marvel comics", "marvel cinematic", "x-men", "avengers", "spider-man", "fantastic four", "guardians of the galaxy", "asgard", "thor (", "hulk", "iron man", "captain america", "wakanda", "black panther", "doctor strange", "daredevil", "ghost rider", "inhumans", "eternals", "punisher", "deadpool", "venom", "s.h.i.e.l.d", "blade (", "ant-man", "wolverine", "infinity")
SKIP = ("images", "redirect", "stub", "game", "film", "episode", "navig", "titles", "creator", "lists of", "actor", "non-free", "television", "soundtrack", "albums", "novel", "attraction", "merch", "toy", "template", "vs.", "by writer", "storylines", "in other media", "events")
ROOTS = ["Marvel Comics characters", "Marvel Cinematic Universe characters", "Marvel Comics teams", "Marvel Comics locations", "Marvel Comics dimensions", "Marvel Comics planets", "Marvel Comics species", "Marvel Comics objects", "Marvel Comics weapons"]
seen, pages, q = set(), collections.defaultdict(set), collections.deque((r, 0) for r in ROOTS)
while q:
    cat, d = q.popleft()
    if cat in seen: continue
    seen.add(cat); cont = {}
    while True:
        r = api(action="query", list="categorymembers", cmtitle="Category:" + cat, cmlimit=500, cmtype="page|subcat", **cont)
        for m in r.get("query", {}).get("categorymembers", []):
            if m["ns"] == 14:
                n = m["title"][9:]; l = n.lower()
                if d < 3 and any(k in l for k in KEEP) and not any(s in l for s in SKIP): q.append((n, d + 1))
            elif m["ns"] == 0: pages[m["title"]].add(cat)
        cont = r.get("continue") or {}
        if not cont: break
print(len(seen), "categories", len(pages), "pages", flush=True)
v, titles = collections.Counter(), sorted(pages)
for i in range(0, len(titles), 50):
    cont = {}
    while True:
        r = api(action="query", prop="pageviews", titles="|".join(titles[i:i + 50]), **cont)
        for p in r.get("query", {}).get("pages", []):
            if p.get("pageviews"): v[p["title"]] = sum(x or 0 for x in p["pageviews"].values())
        cont = r.get("continue") or {}
        if not cont: break
out = sorted(({"title": t, "views60": v[t], "cats": sorted(pages[t])} for t in titles), key=lambda x: -x["views60"])
OUT.mkdir(parents=True, exist_ok=True); (OUT / "wiki_pages.json").write_text(json.dumps(out, ensure_ascii=False, indent=0))
print("no views", sum(1 for o in out if not o["views60"]))
for i in (0, 50, 100, 200, 300, 400, 500, 600, 800, 1000, 1200):
    if i < len(out): print(i, out[i]["title"], out[i]["views60"])
