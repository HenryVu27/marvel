"""Third look for people without a picture. Output data/raw/more.json: id -> {page, file, img, local, kind}, files in data/img.
kind: section (picture inside a list article), group (a shared picture, needs a crop), actor (a free photo of the actor), set (the public superhero-api picture set).
One Wikipedia request at a time, 3 seconds apart."""
import json, re, pathlib, time, urllib.request, urllib.parse, hashlib, glob
R = pathlib.Path(__file__).parent.parent; D = R / "data/img"; UA = {"User-Agent": "multiverse-atlas-research/0.4 (small lead images, one request at a time)"}
def get(u, tries=5):
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r: b = r.read(); time.sleep(3); return b
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503): print(e.code, u[:120], flush=True); time.sleep(3); return None
            time.sleep(int(e.headers.get("retry-after") or 20) + 2)
        except Exception as e: print(e, flush=True); time.sleep(5)
def api(**q): return json.loads(get("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode({**q, "action": "query", "format": "json", "formatversion": 2, "maxlag": 5})))["query"]
db = json.loads((R / "src/data/db.json").read_text()); W = json.loads((R / "data/raw/wiki.json").read_text()); have = json.loads((R / "src/data/credits.json").read_text())
norm = lambda t: (t or "").split("#")[0].replace("_", " ").strip(); key = lambda s: re.sub(r"[^a-z0-9]", "", (s or "").lower()); out = {}
miss = [c for c in db["characters"] if c["id"] not in have]; wiki = {}
for f in glob.glob(str(R / "data/parts/characters*.json")):
    for o in json.loads(pathlib.Path(f).read_text()): wiki[o["id"]] = o.get("wiki") or ""
# pictures inside list articles
want = {}
for c in miss:
    t = wiki.get(c["id"], ""); w = W.get(norm(t)) or {}; frag = t.split("#")[1] if "#" in t else w.get("frag")
    if frag and w.get("to"): want[c["id"]] = (w["to"], frag)
pages = sorted({a for a, _ in want.values()}); text = {}
for i in range(0, len(pages), 8):
    for p in api(titles="|".join(pages[i:i + 8]), prop="revisions", rvprop="content", rvslots="main")["pages"]:
        if p.get("revisions"): text[p["title"]] = p["revisions"][0]["slots"]["main"]["content"]
files = {}
for i, (pg, frag) in want.items():
    t = text.get(pg, ""); parts = re.split(r"^(={2,5})\s*(.*?)\s*\1\s*$", t, flags=re.M); body = None
    for k in range(1, len(parts) - 2, 3):
        if key(re.sub(r"[\[\]']|\{\{.*?\}\}", "", parts[k + 1])) == key(frag): body = parts[k + 2]; break
    m = re.search(r"(?:File:|Image:|image\s*=\s*)\s*([^|\]\n<{=]+?\.(?:jpe?g|png|gif|webp))", body or "", re.I)
    if m: files[i] = (pg, m.group(1).strip())
print("section pictures", {k: v[1] for k, v in files.items()}, flush=True)
fl = sorted({f for _, f in files.values()}); url = {}
for i in range(0, len(fl), 40):
    q = api(titles="|".join("File:" + f for f in fl[i:i + 40]), prop="imageinfo", iiprop="url", iiurlwidth=400); back = {a["to"]: a["from"] for a in q.get("normalized", [])}
    for p in q["pages"]:
        if p.get("imageinfo"): url[back.get(p["title"], p["title"])[5:]] = p["imageinfo"][0].get("thumburl") or p["imageinfo"][0]["url"]
for i, (pg, f) in files.items():
    if f in url: out[i] = {"page": pg, "file": f, "img": url[f], "kind": "section"}
# shared pictures
for c in miss:
    w = W.get(norm(wiki.get(c["id"]))) or {}
    if c["id"] not in out and w.get("img"): out[c["id"]] = {"page": w["to"], "file": w["file"], "img": w["img"], "kind": "group"}
# the public set
S = {}
for a in json.loads((R / "data/raw/shapi/all.json").read_text()):
    if "marvel" in (a["biography"]["publisher"] or "marvel").lower() or a["biography"]["publisher"] in ("", None): S.setdefault(key(a["name"]), a)
for c in miss:
    a = S.get(key(c["name"]))
    if a and c["id"] not in files: out[c["id"]] = {"page": "", "file": a["slug"], "img": a["images"]["md"], "kind": "set"}
# actors, for people on screen with no still and no comics picture
DRAWN = set("korg goose gargantos miss-minutes alioth peter-b-parker spider-man-india jefferson-davis rio-morales prowler-miles doorman herbie h-e-r-b-i-e".split())
got = set(have) | set(out); people = {}
for s in db["screen"]:
    if s["id"] in have or s.get("spoiler") or s["id"][4:] in DRAWN or (s.get("comic") in got): continue
    a = re.split(r",| and | / |\(|;", s.get("actor") or "")[0].strip()
    if a: people[s["id"]] = a
print(len(people), "actors", people, flush=True); names = sorted(set(people.values())); info, alias = {}, {}
for i in range(0, len(names), 40):
    q = api(titles="|".join(names[i:i + 40]), redirects=1, prop="pageimages|pageprops|description", piprop="thumbnail|name", pithumbsize=400, pilicense="free", pilimit=50)
    for a in q.get("normalized", []) + q.get("redirects", []): alias[a["from"]] = a["to"]
    for p in q["pages"]:
        if "thumbnail" in p and "disambiguation" not in p.get("pageprops", {}): info[p["title"]] = {"page": p["title"], "file": p["pageimage"], "img": p["thumbnail"]["source"], "about": p.get("description", ""), "kind": "actor"}
for i, a in people.items():
    x = a
    for _ in range(3): x = alias.get(x, x)
    if x in info: out[i] = info[x]
    else: print("no photo", i, a)
print("check these are actors:", {i: (o["page"], o["about"]) for i, o in out.items() if o["kind"] == "actor" and not re.search("act|comedi|perform|wrestl|rapper|singer|dancer|martial", o["about"])}, flush=True)
for n, (i, o) in enumerate(out.items()):
    u = o["img"].split("?")[0]; name = hashlib.md5(u.encode()).hexdigest()[:12] + "." + u.rsplit(".", 1)[-1].lower(); dst = D / name
    if not dst.exists():
        b = get(o["img"])
        if b: dst.write_bytes(b)
    if dst.exists(): o["local"] = name
(R / "data/raw/more.json").write_text(json.dumps({i: o for i, o in out.items() if o.get("local")}, ensure_ascii=False, indent=0)); print("done", len(out), {k: sum(o["kind"] == k for o in out.values()) for k in ("section", "group", "set", "actor")})
