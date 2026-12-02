#!/usr/bin/env python3
"""Usage: check.py <spotify_artist_id> ... -> prints name + top 3 tracks for verification."""
import sys, re, json, urllib.request

def fetch(aid):
    req = urllib.request.Request(f"https://open.spotify.com/embed/artist/{aid}", headers={"User-Agent": "Mozilla/5.0"})
    h = urllib.request.urlopen(req, timeout=20).read().decode()
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', h, re.S)
    e = json.loads(m.group(1))["props"]["pageProps"]["state"]["data"]["entity"]
    return e

for aid in sys.argv[1:]:
    try:
        e = fetch(aid)
        tracks = [(t.get("title"), t.get("uri", "").split(":")[-1], t.get("subtitle")) for t in e.get("trackList", [])[:3]]
        print(json.dumps({"id": aid, "name": e.get("name"), "tracks": tracks}, ensure_ascii=False))
    except Exception as ex:
        print(json.dumps({"id": aid, "error": str(ex)}))
