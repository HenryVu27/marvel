"""Turn the hand-written roster files into clean per-agent lists and one id list for validation."""
import re, json, pathlib
R = pathlib.Path(__file__).parent.parent / "data/roster"
def parse(f):
    t = re.sub(r"^(Comics|Screen|Games|Root order).*?:", "", f.read_text())
    out = []
    for m in re.finditer(r"(?<![\w-])([a-z][a-z0-9]*(?:-[a-z0-9]+)*)(\([^)]*\))?", t):
        i, note = m.group(1), (m.group(2) or "")[1:-1]
        if i.endswith("-skip") or i.endswith("-none"): continue
        out.append((i, note))
    return out
ids, chars = {}, []
for f in sorted(R.glob("c[1-5]-*.txt")):
    items = [x for x in parse(f)]
    chars += [i for i, _ in items]
    n = 2 if len(items) > 100 else 1
    k = -(-len(items) // n)
    for p in range(n):
        part = items[p * k:(p + 1) * k]
        name = f"{f.stem.split('-')[0]}{'ab'[p]}"
        (R / f"part-{name}.txt").write_text("\n".join(i + (f"  # {n_}" if n_ else "") for i, n_ in part) + "\n")
        print(name, len(part), part[0][0], "..", part[-1][0])
dup = {i for i in chars if chars.count(i) > 1}; print("total", len(chars), "dup", dup)
(R / "character-ids.json").write_text(json.dumps(sorted(set(chars))))
