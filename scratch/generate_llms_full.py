import os
import re
import html


def strip_html(text: str) -> str:
    text = re.sub(r'<br\s*/?>', '\n', text)
    text = re.sub(r'</(p|li|tr|h[1-6]|div|blockquote)>', '\n', text)
    text = re.sub(r'<t[hd][^>]*>', ' | ', text)
    text = re.sub(r'<[^>]+>', '', text)
    text = html.unescape(text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()


def generate_llms_full():
    base_dir = "/Users/vikasyewle/goelgangalegendcounty"
    site_url = "https://www.goelgangalegend.com"

    with open(os.path.join(base_dir, "public/llms.txt"), "r", encoding="utf-8") as f:
        llms_base = f.read().strip()

    out = [
        "# Goel Ganga Legend County Bavdhan — Complete AI Knowledge Base (llms-full.txt)",
        "",
        "> Authoritative full-text reference for ChatGPT Search (OAI-SearchBot), Google Gemini (Google-Extended), Google AI Overviews, Perplexity, and Claude.",
        f"> Canonical URL: {site_url}/",
        "> MahaRERA Registration: P52100054578",
        "",
        llms_base,
        "",
        "---",
        "",
        "## Detailed Configuration, Location & Topic Silos (24 Pages)",
        "",
    ]

    # Parse silos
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
        heading_m = re.search(r"heading:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)

        title = title_m.group(1).replace("\\'", "'") if title_m else slug
        desc = desc_m.group(1).replace("\\'", "'") if desc_m else ""
        heading = heading_m.group(1).replace("\\'", "'") if heading_m else title

        out.append(f"### {heading}")
        out.append(f"- **URL**: {site_url}/{slug}")
        out.append(f"- **Title**: {title}")
        out.append(f"- **Summary**: {desc}")

        faqs = re.findall(
            r"\{\s*question:\s*['\"]((?:[^'\"\\]|\\.)*)['\"],\s*answer:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]\s*\}",
            block,
        )
        if faqs:
            out.append("- **Key Q&A**:")
            for q, a in faqs[:5]:
                out.append(f"  - **Q: {q.replace(chr(92) + chr(39), chr(39))}** — {a.replace(chr(92) + chr(39), chr(39))}")
        out.append("")

    out.extend([
        "---",
        "",
        "## Research Articles & Market Guides (14 Insights)",
        "",
    ])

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
        date_m = re.search(r"date:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)
        cat_m = re.search(r"category:\s*['\"]((?:[^'\"\\]|\\.)*)['\"]", block)

        title = title_m.group(1).replace("\\'", "'") if title_m else slug
        desc = desc_m.group(1).replace("\\'", "'") if desc_m else ""
        date = date_m.group(1) if date_m else "2026"
        cat = cat_m.group(1) if cat_m else "Insights"

        out.append(f"### {title}")
        out.append(f"- **URL**: {site_url}/insights/{slug}")
        out.append(f"- **Category**: {cat} | **Published**: {date}")
        out.append(f"- **Summary**: {desc}")
        out.append("")

    dest = os.path.join(base_dir, "public/llms-full.txt")
    with open(dest, "w", encoding="utf-8") as f:
        f.write("\n".join(out))
    print(f"Generated {dest} with {len(silo_matches)} silos and {len(art_matches)} articles ({os.path.getsize(dest)} bytes).")


if __name__ == "__main__":
    generate_llms_full()
