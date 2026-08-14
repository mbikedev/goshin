import json
import re

SRC = "/Users/mbike/Documents/goshin-original/A33japanseWoordenlijst.html"
OUT = "/Users/mbike/Documents/goshin/src/data/woordenlijst.json"

with open(SRC, "r", encoding="utf-8", errors="ignore") as f:
    html = f.read()

letters = []
for h2_m in re.finditer(r'<h2[^>]*id="([A-Z])"[^>]*>.*?</h2>(.*?)(?=<h2|<h3)', html, re.S):
    letter = h2_m.group(1)
    block = h2_m.group(2)
    terms = []
    for li_m in re.finditer(r'<LI><span[^>]*>([^<]*)</span>\s*([^<]*)', block):
        term = li_m.group(1).strip().rstrip(":").strip()
        meaning = li_m.group(2).strip()
        meaning = re.sub(r"\s+", " ", meaning)
        if term:
            terms.append({"term": term, "meaning": meaning})
    if terms:
        letters.append({"letter": letter, "terms": terms})

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(letters, f, ensure_ascii=False, indent=2)

total = sum(len(l["terms"]) for l in letters)
print(f"Parsed {len(letters)} letters, {total} terms -> {OUT}")
