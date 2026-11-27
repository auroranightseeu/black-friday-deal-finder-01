#!/usr/bin/env python3
"""Scratch helper: fetch a store page through r.jina.ai and print the price facts we need, compactly.
Not part of the site; used only while collecting offers."""
import re
import subprocess
import sys

url = sys.argv[1]
raw = subprocess.run(
    ["curl", "-sS", "--max-time", "60", "https://r.jina.ai/" + url],
    capture_output=True, text=True).stdout

title = re.search(r"^Title:\s*(.*)$", raw, re.M)
buy = re.search(r'"displayPrice":"(\$[0-9.,]+)"', raw)
lists = re.findall(r"List: *(\$[0-9][0-9,]*\.[0-9][0-9])", raw)
listprice = re.findall(r"List Price: *(\$[0-9][0-9,]*\.[0-9][0-9])", raw)
badge = re.findall(r"(Black Friday Deal|Limited time deal|Deal of the Day|Lightning Deal)", raw)
stock = re.findall(r"(In Stock|Currently unavailable|Out of Stock|Temporarily out of stock)", raw)
price_rows = re.findall(r"Price, product page\[([^\]]*)\]", raw)

print("URL:", url)
print("TITLE:", (title.group(1)[:150] if title else "-"))
print("BUYBOX:", buy.group(1) if buy else "-")
print("PRICE_ROWS:", price_rows[:3])
print("LIST(candidates):", lists[:4])
print("LIST_PRICE_ALT:", listprice[:2])
print("BADGE:", sorted(set(badge))[:3])
print("STOCK:", sorted(set(stock))[:3])
print("LEN:", len(raw))
open("/tmp/last_page.txt", "w").write(raw)
