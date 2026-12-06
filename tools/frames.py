"""Downloads frames of the channel videos for the site pictures: YouTube keeps the cover and three automatic frames
(at about 1/4, 1/2, 3/4 of a video) in several sizes. Run by .github/workflows/frames.yml (by hand): the frames land in
data/frames/<video>_<n>.jpg (n = 0 the cover, 1-3 the frames) for Claude to pick the site pictures from.
"""
import os
import re
import urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "data", "frames")
SIZES = ["maxres", "sd", "hq"]  # 1280x720, 640x480, 480x360


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (site frames)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main():
    import videos
    xml = videos.get("https://www.youtube.com/feeds/videos.xml?channel_id=" + videos.channel_id()).encode("utf-8").decode("utf-8")
    ids = re.findall(r"<yt:videoId>([\w-]+)</yt:videoId>", xml)
    os.makedirs(OUT, exist_ok=True)
    n = 0
    for vid in ids:
        for k, name in enumerate(["default", "1", "2", "3"]):
            out = os.path.join(OUT, "%s_%d.jpg" % (vid, k))
            if os.path.exists(out):
                continue
            for size in SIZES:
                url = "https://i.ytimg.com/vi/%s/%s%s.jpg" % (vid, size, name if name != "default" else "default")
                try:
                    data = get(url)
                except Exception:
                    continue
                if len(data) > 3000:  # the 120x90 grey "no picture" stub is ~1 KB
                    open(out, "wb").write(data)
                    n += 1
                    break
    print("%d frames of %d videos" % (n, len(ids)))


if __name__ == "__main__":
    import sys
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    main()
