"""stdin lines `id x y size` (or `id -` to refuse the picture) -> data/crops.json"""
import sys, json, pathlib
f = pathlib.Path(__file__).parent.parent / "data/crops.json"; d = json.loads(f.read_text()) if f.exists() else {}
for l in sys.stdin.read().replace(";", "\n").split("\n"):
    p = l.split()
    if len(p) == 2: d[p[0]] = None
    elif len(p) == 4: d[p[0]] = [float(x) for x in p[1:]]
    elif p: print("bad", l)
f.write_text("{\n" + ",\n".join(f'"{k}": {json.dumps(v)}' for k, v in sorted(d.items())) + "\n}\n"); print(len(d))
