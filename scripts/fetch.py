#!/usr/bin/env python3
"""Scratch helper: fetch through the reader proxy with backoff, so a per-IP 429 does not sink the run.
Prints the price facts for one store page. Not part of the site."""
import os
import re
import subprocess
import sys
import time

url = sys.argv[1]
out = "/tmp/page_%s.txt" % re.sub(r"[^a-z0-9]+", "_", url.lower())[-60:]
raw = ""
for attempt in range(6):
    raw = subprocess.run(
        ["curl", "-sS", "--max-time", "70", "https://r.jina.ai/" + url],
        capture_output=True, text=True).stdout
    if '"code":429' not in raw and len(raw) > 1200:
        break
    wait = 20 * (attempt + 1)
    print("  retry in %ds (len=%d)" % (wait, len(raw)), file=sys.stderr)
    time.sleep(wait)

open(out, "w").write(raw)
open("/tmp/last_page.txt", "w").write(raw)

title = re.search(r"^Title:\s*(.*)$", raw, re.M)
buy = re.search(r'"displayPrice":"(\$[0-9.,]+)"', raw)
print("URL:", url)
print("TITLE:", (title.group(1)[:140] if title else "-"))
print("BUYBOX:", buy.group(1) if buy else "-")
print("LIST:", re.findall(r"List: *(\$[0-9][0-9,]*\.[0-9][0-9])", raw)[:3])
print("LIST_ALT:", re.findall(r"List Price: *(\$[0-9][0-9,]*\.[0-9][0-9])", raw)[:2])
print("WAS:", re.findall(r"Was \$([0-9][0-9,]*\.[0-9][0-9])", raw)[:3])
print("NOW:", re.findall(r"Now \$([0-9][0-9,]*\.[0-9][0-9])", raw)[:3])
print("BADGE:", sorted(set(re.findall(r"(Black Friday Deal|Limited time deal|Deal of the Day)", raw)))[:3])
print("STOCK:", sorted(set(re.findall(r"(In Stock|Currently unavailable|Out of Stock)", raw)))[:3])
print("LEN:", len(raw), "FILE:", out)
