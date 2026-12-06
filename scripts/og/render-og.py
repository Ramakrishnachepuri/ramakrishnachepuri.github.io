"""Render public/og.png from scripts/og/og.html using the site's own built fonts.
Run after `npm run build`:  python3 scripts/og/render-og.py   (needs: pip install playwright)"""
import glob, os, shutil, subprocess, sys, time
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
out = os.path.join(root, "out")
css = os.path.basename(glob.glob(os.path.join(out, "_next/static/css/*.css"))[0])
html = open(os.path.join(root, "scripts/og/og.html")).read().replace("__CSS__", f"/_next/static/css/{css}")
open(os.path.join(out, "__og.html"), "w").write(html)
srv = subprocess.Popen([sys.executable, "-m", "http.server", "4174", "-d", out], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
        pg.goto("http://localhost:4174/__og.html", wait_until="networkidle"); pg.wait_for_timeout(600)
        pg.screenshot(path=os.path.join(root, "public/og.png")); b.close()
finally:
    srv.terminate(); os.remove(os.path.join(out, "__og.html"))
print("wrote public/og.png")
