import json
import os
import re
import subprocess

_dim_cache = {}


def get_dimensions(local_path):
    if local_path in _dim_cache:
        return _dim_cache[local_path]
    try:
        out = subprocess.run(
            ["sips", "-g", "pixelWidth", "-g", "pixelHeight", local_path],
            capture_output=True, text=True, timeout=10,
        ).stdout
        w = int(re.search(r"pixelWidth:\s*(\d+)", out).group(1))
        h = int(re.search(r"pixelHeight:\s*(\d+)", out).group(1))
        _dim_cache[local_path] = (w, h)
        return (w, h)
    except Exception:
        _dim_cache[local_path] = (800, 600)
        return (800, 600)

SRC_DIR = "/Users/mbike/Documents/goshin-original"
OUT_FILE = "/Users/mbike/Documents/goshin/src/data/fotoarchief.json"

# Orphaned/legacy files not linked from the live Fotoarchief index page
EXCLUDE = {
    "A32_19650000_folder0.htm",
    "A32_20010504_gekruiste_kumi-kata.htm",
    "A32_T_20090426_Rob_Kroonen_@_Belgium_Judo_Masters.htm",
}

entries = []

for fname in sorted(os.listdir(SRC_DIR)):
    if not fname.startswith("A32_") or not (fname.endswith(".htm") or fname.endswith(".html")):
        continue
    if fname in EXCLUDE:
        continue
    path = os.path.join(SRC_DIR, fname)
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        html = f.read()

    # slug from filename
    slug = re.sub(r"^A32_", "", fname)
    slug = re.sub(r"\.html?$", "", slug)
    slug = slug.lower()
    slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")

    is_tech = fname.startswith("A32_T_")

    # year: first 4-digit run after A32_ or A32_T_
    m = re.search(r"A32_(?:T_)?(\d{4})", fname)
    year = int(m.group(1)) if m else None

    # breadcrumb active span = page title
    active_m = re.search(r'<li class="active">\s*<span>(.*?)</span>', html, re.S)
    if active_m:
        raw_title = re.sub(r'(?i)<br\s*/?>', " ", active_m.group(1))
        raw_title = re.sub(r"<[^>]+>", "", raw_title)
        raw_title = raw_title.replace("&rsquo;", "’").replace("&eacute;", "é").replace("&amp;", "&")
        title = re.sub(r"\s+", " ", raw_title).strip()
    else:
        title = fname

    # parent breadcrumb (category label e.g. "2010 > ." or "2011: techniek Jean")
    crumbs = re.findall(r'<a href="A31Fotoarchief\.html#([^"]+)">([^<]+)</a>', html)
    category_anchor, category_label = (crumbs[0] if crumbs else (None, None))

    # main section content only (between <section class="col-xs-12"> and closing before scripts)
    section_m = re.search(r'<section class="col-xs-12">(.*?)</section>', html, re.S)
    section_html = section_m.group(1) if section_m else ""

    # h3 heading
    h3_m = re.search(r'<h3[^>]*>(.*?)</h3>', section_html, re.S)
    if h3_m:
        raw_heading = re.sub(r'(?i)<br\s*/?>', " ", h3_m.group(1))
        raw_heading = re.sub(r"<[^>]+>", "", raw_heading)
        raw_heading = raw_heading.replace("&rsquo;", "’").replace("&eacute;", "é").replace("&amp;", "&")
        heading = re.sub(r"\s+", " ", raw_heading).strip()
    else:
        heading = title

    # paragraphs (strip tags, decode <br>)
    paragraphs = []
    for p_m in re.finditer(r'<p[^>]*>(.*?)</p>', section_html, re.S):
        raw = p_m.group(1)
        raw = re.sub(r'(?i)<br\s*/?>', "\n", raw)
        raw = re.sub(r"<[^>]+>", "", raw)
        raw = raw.replace("&rsquo;", "’").replace("&eacute;", "é").replace("&amp;", "&")
        text = raw.strip()
        if text:
            paragraphs.append(text)

    # images (skip external/dead hotlinks, e.g. old Google Photos URLs, and the site logo)
    images = []
    for img_m in re.finditer(r'<img\b[^>]*>', section_html):
        tag = img_m.group(0)
        src_m = re.search(r'src="([^"]+)"', tag)
        alt_m = re.search(r'alt="([^"]*)"', tag)
        if not src_m:
            continue
        src = src_m.group(1)
        if src.startswith("http") or "goshin_logo" in src:
            continue
        if not src.startswith("img/"):
            continue
        local_path = os.path.join("/Users/mbike/Documents/goshin/public/images", src)
        if not os.path.exists(local_path):
            continue
        w, h = get_dimensions(local_path)
        images.append({
            "src": "/images/" + src,
            "alt": alt_m.group(1) if alt_m else "",
            "width": w,
            "height": h,
        })

    # youtube video
    video = None
    yt_m = re.search(r'<iframe[^>]*src="([^"]*youtube[^"]*)"', section_html)
    if yt_m:
        video = yt_m.group(1).replace("http://", "https://")

    entries.append({
        "slug": slug,
        "year": year,
        "isTech": is_tech,
        "categoryAnchor": category_anchor,
        "categoryLabel": category_label,
        "title": title,
        "heading": heading,
        "paragraphs": paragraphs,
        "images": images,
        "video": video,
    })

os.makedirs(os.path.dirname(OUT_FILE), exist_ok=True)
with open(OUT_FILE, "w", encoding="utf-8") as f:
    json.dump(entries, f, ensure_ascii=False, indent=2)

print(f"Parsed {len(entries)} entries -> {OUT_FILE}")
missing_images = 0
for e in entries:
    for img in e["images"]:
        local_path = "/Users/mbike/Documents/goshin/public" + img["src"]
        if not os.path.exists(local_path):
            missing_images += 1
print(f"Missing local image files: {missing_images}")
