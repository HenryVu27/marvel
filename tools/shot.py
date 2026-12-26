"""Screenshot helper: uv run --with playwright python -I tools/shot.py URL OUT [WIDTH] [HEIGHT] [full]"""
import sys, glob, os
from playwright.sync_api import sync_playwright as P
u, o = sys.argv[1:3]; w = int((sys.argv[3:4] or [1000])[0]); h = int((sys.argv[4:5] or [700])[0])
x = sorted(glob.glob(os.path.expanduser("~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/*headless*shell")))
with P() as p:
    b = p.chromium.launch(executable_path=x[-1] if x else None, channel=None if x else "chrome")
    g = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
    g.on("console", lambda m: m.type == "error" and print("console:", m.text)); g.on("pageerror", lambda e: print("pageerror:", e))
    g.goto(u); g.wait_for_timeout(900); g.screenshot(path=o, full_page="full" in sys.argv); b.close()
