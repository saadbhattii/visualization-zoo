# Render a contact sheet of SVGs to PNG for visual review: python3 shot.py pattern out.png
import sys, glob, os
from playwright.sync_api import sync_playwright
pat = sys.argv[1]; out = sys.argv[2]
fs = sorted(f for f in glob.glob(''+(sys.argv[3] if len(sys.argv)>3 else '/tmp/svg')+'/*.svg') if pat in os.path.basename(f))
html = "<html><body style='margin:0;display:grid;grid-template-columns:repeat(3,480px);gap:6px;background:#888'>" + "".join(f"<div style='background:#fff'><div style='font:11px sans-serif'>{os.path.basename(f)}</div>{open(f).read().replace('<svg ','<svg width=480 ')}</div>" for f in fs) + "</body></html>"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1460, 'height': 800}); pg.set_content(html); pg.screenshot(path=out, full_page=True); print(len(fs), 'rendered')
