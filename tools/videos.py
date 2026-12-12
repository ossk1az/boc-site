"""Collects the videos of the YouTube channel about the bridge battle and the siege into data/videos.json.

Run by .github/workflows/videos.yml every hour (GitHub's servers reach YouTube; no key is needed: the public RSS feed of
the channel). The feed holds only the last 15 videos, so the file keeps what it found before (at most KEEP videos).
  python3 tools/videos.py [--feed file.xml]   (a saved feed, for a test)
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

HANDLE = "bridgeofconflict"
KEEP = 30
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "videos.json")
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015",
      "media": "http://search.yahoo.com/mrss/"}
# what a video is about: its title and description (the channel program writes "Тип: Битва за мост" or #БитваЗаМост)
KINDS = [("siege", re.compile(r"осад|ОсадаБритании|Ч[её]рн\w* Знам|маршал|Kael|Сердце Британии", re.I)),
         ("bridge", re.compile(r"мост|БитваЗаМост|жаровн|Wyrm|вирм|Хранител\w* моста", re.I))]


def transient(e):
    """A 5xx, 403, 429 or network error: YouTube's feed gives these now and then (403 when it briefly blocks
    GitHub's servers), and they pass by themselves. A 404 (wrong channel id) is not one."""
    if isinstance(e, urllib.error.HTTPError):
        return e.code >= 500 or e.code in (403, 429)
    return isinstance(e, (urllib.error.URLError, TimeoutError, ConnectionError))


def get(url, tries=4):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (site videos list)", "Accept-Language": "ru"})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode("utf-8", "replace")
        except Exception as e:
            if not transient(e) or i == tries - 1:
                raise
            print("%s: %s, again in %ds" % (url, e, 15 * (i + 1)), file=sys.stderr)
            time.sleep(15 * (i + 1))


def channel_id():
    cid = os.environ.get("YT_CHANNEL_ID", "").strip()
    if cid:
        return cid
    page = get("https://www.youtube.com/@%s" % HANDLE)
    m = re.search(r'"(?:externalId|channelId)":"(UC[\w-]{22})"', page) or re.search(r"channel/(UC[\w-]{22})", page)
    if not m:
        raise SystemExit("channel id not found on the page of @%s (set the repository variable YT_CHANNEL_ID)" % HANDLE)
    return m.group(1)


def parse(xml):
    root = ET.fromstring(xml)
    out = []
    for e in root.findall("a:entry", NS):
        vid = e.findtext("yt:videoId", "", NS)
        title = e.findtext("a:title", "", NS)
        desc = e.findtext("media:group/media:description", "", NS) or ""
        link = (e.find("a:link", NS).get("href") if e.find("a:link", NS) is not None else "") or ""
        desc = desc.split("Bridge of Conflict - PvP-сервер")[0]  # the common footer of every video names the bridge
        typ = re.search(r"Тип:\s*(.+)", desc)
        text = typ.group(1) if typ else title + "\n" + desc  # "Тип: ..." of the channel program decides when it is there
        kind = next((k for k, rx in KINDS if rx.search(text)), None)
        if re.search(r"гайд|guide", title, re.I):
            kind = None  # class guides mention the bridge in passing
        if not vid or not kind:
            continue
        out.append({"id": vid, "title": re.sub(r"\s*\|\s*Bridge of Confli\w*|\s*#\w+", "", title).strip(),
                    "published": e.findtext("a:published", "", NS), "kind": kind,
                    "short": "/shorts/" in link or "#shorts" in (title + desc).lower()})
    return out


def main():
    a = sys.argv[1:]
    try:
        xml = open(a[1], encoding="utf-8").read() if len(a) == 2 and a[0] == "--feed" else \
            get("https://www.youtube.com/feeds/videos.xml?channel_id=" + channel_id())
    except Exception as e:
        if not transient(e):
            raise
        # YouTube is down for a while: keep the list as it is, the next hourly run updates it
        print("::warning::YouTube feed unavailable (%s), data/videos.json left as it is" % e)
        return
    fresh = parse(xml)
    old = []
    if os.path.exists(OUT):
        try:
            old = json.load(open(OUT, encoding="utf-8")).get("videos", [])
        except ValueError:
            old = []
    seen = {v["id"]: v for v in old}
    for v in fresh:
        seen[v["id"]] = v
    for v in seen.values():
        v["title"] = re.sub(r"\s*\|\s*Bridge of Confli\w*|\s*#\w+", "", v["title"]).strip()
    feed_ids = set(re.findall(r"<yt:videoId>([\w-]+)</yt:videoId>", xml))
    for vid in list(seen):
        if vid in feed_ids and vid not in {v["id"] for v in fresh}:
            del seen[vid]  # still in the feed but no longer counted as a bridge/siege video
    videos = sorted(seen.values(), key=lambda v: v.get("published", ""), reverse=True)[:KEEP]
    data = {"channel": "https://www.youtube.com/@%s" % HANDLE, "videos": videos}
    text = json.dumps(data, ensure_ascii=False, indent=1) + "\n"
    if os.path.exists(OUT) and open(OUT, encoding="utf-8").read() == text:
        print("no change (%d videos)" % len(videos))
        return
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, "w", encoding="utf-8").write(text)
    print("%d videos (%d new in the feed)" % (len(videos), len(fresh)))


if __name__ == "__main__":
    main()
