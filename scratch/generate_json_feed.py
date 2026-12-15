import json
import os
import re


def generate_json_feed():
    base_dir = "/Users/vikasyewle/goelgangalegendcounty"
    site_url = "https://www.goelgangalegend.com"
    items = []

    # 1. Silos
    with open(os.path.join(base_dir, "src/data/siloData.ts"), "r", encoding="utf-8") as f:
        silo_content = f.read()

    silo_matches = list(re.finditer(r"['\"]?([a-zA-Z0-9\.\-_]+)['\"]?:\s*\{\s*slug:\s*'([^']+)',", silo_content))
    for idx, match in enumerate(silo_matches):
        slug = match.group(2)
        start_idx = match.start()
        end_idx = silo_matches[idx + 1].start() if idx + 1 < len(silo_matches) else len(silo_content)
        block = silo_content[start_idx:end_idx]

        title_m = re.search(r"title:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        desc_m = re.search(r"description:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        title = title_m.group(1).replace("\\'", "'") if title_m else slug
        desc = desc_m.group(1).replace("\\'", "'") if desc_m else ""

        items.append({
            "id": f"{site_url}/{slug}",
            "url": f"{site_url}/{slug}",
            "title": title,
            "summary": desc,
            "tags": ["Goel Ganga Legend County", "Bavdhan", "Pune Real Estate", "MahaRERA P52100054578"],
        })

    # 2. Insights Articles
    with open(os.path.join(base_dir, "src/pages/ArticlePage.tsx"), "r", encoding="utf-8") as f:
        article_content = f.read()

    art_matches = list(re.finditer(r"'([a-zA-Z0-9\.\-_]+)':\s*\{", article_content))
    for idx, match in enumerate(art_matches):
        slug = match.group(1)
        if slug == "main":
            continue
        start_idx = match.start()
        end_idx = art_matches[idx + 1].start() if idx + 1 < len(art_matches) else article_content.find("export default function ArticlePage")
        block = article_content[start_idx:end_idx]

        title_m = re.search(r"title:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        desc_m = re.search(r"description:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        date_m = re.search(r"publishIsoDate:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        img_m = re.search(r"image:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)

        title = title_m.group(1).replace("\\'", "'") if title_m else slug
        desc = desc_m.group(1).replace("\\'", "'") if desc_m else ""
        pub_date = date_m.group(1) if date_m else "2026-12-15T09:00:00+05:30"
        img_rel = img_m.group(1) if img_m else "/hero-aerial.webp"

        items.append({
            "id": f"{site_url}/insights/{slug}",
            "url": f"{site_url}/insights/{slug}",
            "title": title,
            "summary": desc,
            "image": f"{site_url}{img_rel}",
            "date_published": pub_date,
            "tags": ["Goel Ganga Legend County", "Bavdhan", "Pune", "Insights"],
        })

    feed = {
        "version": "https://jsonfeed.org/version/1.1",
        "title": "Goel Ganga Legend County, Bavdhan — Official Feed",
        "home_page_url": f"{site_url}/",
        "feed_url": f"{site_url}/feed.json",
        "description": "30-Acre Luxury Sports Township in Bavdhan, Pune (MahaRERA P52100054578). Official configurations, pricing, floor plans, amenities, and research guides.",
        "language": "en-IN",
        "authors": [{"name": "Goel Ganga Developments", "url": f"{site_url}/"}],
        "items": items,
    }

    dest = os.path.join(base_dir, "public/feed.json")
    with open(dest, "w", encoding="utf-8") as f:
        json.dump(feed, f, indent=2, ensure_ascii=False)
    print(f"Generated JSON Feed 1.1 with {len(items)} items at {dest}")


if __name__ == "__main__":
    generate_json_feed()
