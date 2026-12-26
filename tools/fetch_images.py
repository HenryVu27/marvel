"""Downloads the small Wikipedia lead image for each character, one at a time. Files go to data/img/ (not in git).
Writes data/raw/pics.json: id -> {file, page, src}. Run again to fill gaps. Skips an article that is a list, a
redirect into a section, or a picture used by several characters, since those show somebody else."""
import json, time, urllib.request, urllib.parse, collections, pathlib, re, sys, hashlib
R = pathlib.Path(__file__).parent.parent; W = json.loads((R / "data/raw/wiki.json").read_text()); D = R / "data/img"; D.mkdir(exist_ok=True)
UA = {"User-Agent": "multiverse-atlas-research/0.3 (small lead images, one request at a time)"}
norm = lambda t: t.split("#")[0].replace("_", " ").strip()
def ok(w): return w and w.get("img") and not w.get("frag") and not w.get("disambig") and not re.search(r"^(List|Characters) of|characters$|\bin other media|logo", w["to"] + " " + (w.get("file") or ""), re.I)
pick = {}
for f in sorted((R / "data/parts").glob("*.json")):
    if not f.name.startswith(("characters", "screen")): continue
    for o in json.loads(f.read_text()):
        titles = [o.get("wiki")]
        if f.name.startswith("screen"): titles = [o["name"] + " (Marvel Cinematic Universe)", o.get("wiki")]
        for t in titles:
            if not t or "#" in t: continue
            w = W.get(norm(t))
            if ok(w): pick[o["id"]] = {"file": w["file"], "page": w["to"], "src": w["img"]}; break
W2 = R / "data/raw/wiki2.json"
for i, d in (json.loads(W2.read_text()) if W2.exists() else {}).items(): pick[i] = {"file": d["file"], "page": d["page"], "src": d["img"]}
use = collections.defaultdict(list)
for i, p in pick.items(): use[p["file"]].append(i)
for f, ids in use.items():
    s = [i for i in ids if i.startswith("mcu-")]; c = [i for i in ids if not i.startswith("mcu-")]
    if len(c) > 1:
        slug = re.sub(r"[^a-z0-9]+", "-", re.sub(r" \(.*", "", pick[c[0]]["page"]).lower()).strip("-")
        keep = {"baron-heinrich-zemo": "baron-zemo"}.get(slug, slug)  # the person the article is named after keeps it
        for i in c:
            if i not in (keep, "the-" + keep, keep + "-the-conqueror") and not (keep.startswith(i + "-")): print("shared", i, pick[i]["page"]); pick.pop(i)
out = {}
todo = list(pick.items()); print(len(todo), "pictures", flush=True); bad = 0
for n, (i, p) in enumerate(todo):
    u = p["src"].split("?")[0]; ext = u.rsplit(".", 1)[-1].lower(); name = hashlib.md5(u.encode()).hexdigest()[:12] + "." + (ext if len(ext) < 5 else "jpg"); dst = D / name
    if not dst.exists():
        for k in range(5):
            try:
                with urllib.request.urlopen(urllib.request.Request(p["src"], headers=UA), timeout=40) as r: dst.write_bytes(r.read())
                time.sleep(3); break
            except urllib.error.HTTPError as e:
                if e.code in (429, 503): print(e.read()[:300], dict(e.headers).get("x-ratelimit-limit"), flush=True) if k == 0 else None; w = int(e.headers.get("retry-after") or 20) + 2; print("wait", w, flush=True); time.sleep(w)
                else: print(e.code, i, p["src"], flush=True); break
            except Exception as e: print(e, flush=True); time.sleep(4)
    if dst.exists(): out[i] = {**p, "local": name}
    else: bad += 1
    if n % 20 == 0: print(n, flush=True); (R / "data/raw/pics.json").write_text(json.dumps(out, ensure_ascii=False))
(R / "data/raw/pics.json").write_text(json.dumps(out, ensure_ascii=False)); print("done", len(out), "failed", bad)
