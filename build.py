#!/usr/bin/env python3
"""
Build script for the Shlok Villa site.
  python3 build.py
Produces, next to this file:
  dist/            deployable folder (index.html, css/, js/, images/, fonts/)
  shlok-villa.html single self-contained file (images + fonts embedded)
"""
import base64, mimetypes, os, re, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(ROOT, p), encoding="utf-8").read()

def data_uri(path):
    mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
    if path.endswith(".woff2"): mime = "font/woff2"
    with open(os.path.join(ROOT, path), "rb") as f:
        return f"data:{mime};base64," + base64.b64encode(f.read()).decode()

# ---------- 1) dist folder ----------
dist = os.path.join(ROOT, "dist")
shutil.rmtree(dist, ignore_errors=True)
os.makedirs(dist)
for item in ("index.html", "css", "js", "images", "fonts"):
    src = os.path.join(ROOT, item)
    (shutil.copytree if os.path.isdir(src) else shutil.copy)(src, os.path.join(dist, item))

# ---------- 2) standalone file ----------
html = rd("index.html")
css = rd("css/style.css")
cfg = rd("js/config.js")
js = rd("js/script.js")

# fonts -> data URIs inside the CSS
css = re.sub(r"url\(\.\./(fonts/[\w\-.]+\.woff2)\)", lambda m: f"url({data_uri(m.group(1))})", css)
# images -> embedded once in a lookup table; the data module refers to it by name
used = sorted(set(re.findall(r'"(images/[\w\-]+\.jpg)"', cfg)))
table = "const __IMG = {\n" + ",\n".join(f'  "{u}": "{data_uri(u)}"' for u in used) + "\n};\n"
cfg = table + re.sub(r'"(images/[\w\-]+\.jpg)"', lambda m: f'__IMG["{m.group(1)}"]', cfg)

html = re.sub(r"<!--FONT_PRELOAD-->.*?<!--/FONT_PRELOAD-->\n?", "", html, flags=re.S)
html = re.sub(r"<!--CSS-->.*?<!--/CSS-->", lambda m: f"<style>\n{css}\n</style>", html, flags=re.S)
html = re.sub(r"<!--JS-->.*?<!--/JS-->", lambda m: f"<script>\n{cfg}\n</script>\n<script>\n{js}\n</script>", html, flags=re.S)
html = html.replace('<meta property="og:image" content="images/hero-exterior.jpg">\n', "")

with open(os.path.join(ROOT, "shlok-villa.html"), "w", encoding="utf-8") as f:
    f.write(html)

print("dist/ built;", "shlok-villa.html", round(len(html) / 1024 / 1024, 2), "MB")
