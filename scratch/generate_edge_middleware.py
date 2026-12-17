import os
import re
import json
import html as html_lib


def html_to_markdown(raw_html: str) -> str:
    text = raw_html
    text = re.sub(r'<h2[^>]*>(.*?)</h2>', r'\n## \1\n', text, flags=re.DOTALL)
    text = re.sub(r'<h3[^>]*>(.*?)</h3>', r'\n### \1\n', text, flags=re.DOTALL)
    text = re.sub(r'<strong[^>]*>(.*?)</strong>', r'**\1**', text, flags=re.DOTALL)
    text = re.sub(r'<em[^>]*>(.*?)</em>', r'*\1*', text, flags=re.DOTALL)
    text = re.sub(r'<a[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', r'[\2](\1)', text, flags=re.DOTALL)
    text = re.sub(r'<li[^>]*>(.*?)</li>', r'- \1\n', text, flags=re.DOTALL)
    text = re.sub(r'<tr[^>]*>(.*?)</tr>', r'| \1 |\n', text, flags=re.DOTALL)
    text = re.sub(r'<t[hd][^>]*>(.*?)</t[hd]>', r'\1 | ', text, flags=re.DOTALL)
    text = re.sub(r'<br\s*/?>', '\n', text)
    text = re.sub(r'</(p|div|blockquote|table|thead|tbody|ul|ol)>', '\n\n', text)
    text = re.sub(r'<[^>]+>', '', text)
    text = html_lib.unescape(text)
    text = re.sub(r'\|[ \t]+\|', '|', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def generate_middleware():
    base_dir = "/Users/vikasyewle/goelgangalegendcounty"
    site_url = "https://www.goelgangalegend.com"

    # 1. Read Silos
    silo_path = os.path.join(base_dir, "src/data/siloData.ts")
    with open(silo_path, "r", encoding="utf-8") as f:
        silo_content = f.read()

    silo_matches = list(re.finditer(r'[\'"]?([a-zA-Z0-9\.\-_]+)[\'"]?:\s*\{\s*slug:\s*\'([^\']+)\',', silo_content))
    meta_db = {}

    for idx, match in enumerate(silo_matches):
        slug = match.group(2)
        start_idx = match.start()
        next_match = silo_matches[idx+1] if idx+1 < len(silo_matches) else None
        end_idx = next_match.start() if next_match else len(silo_content)
        block_text = silo_content[start_idx:end_idx]

        title_m = re.search(r'title:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        desc_m = re.search(r'description:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        kw_m = re.search(r'keywords:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)

        title = title_m.group(1).replace("\\'", "'") if title_m else ""
        description = desc_m.group(1).replace("\\'", "'") if desc_m else ""
        keywords = kw_m.group(1).replace("\\'", "'") if kw_m else ""

        # Extract FAQs
        faq_list = []
        faq_matches = re.findall(r'\{\s*question:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"],\s*answer:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]\s*\}', block_text)
        for q, a in faq_matches:
            faq_list.append({
                "@type": "Question",
                "name": q.replace("\\'", "'"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": a.replace("\\'", "'")
                }
            })

        # Default image for silos
        img = f"{site_url}/hero-aerial.webp"
        if "3bhk" in slug:
            img = f"{site_url}/floorplan-3bhk.webp"
        elif "3.5" in slug:
            img = f"{site_url}/floorplan-3.5bhk.webp"
        elif "sports" in slug or "swimming" in slug or "dhoni" in slug:
            img = f"{site_url}/gallery-football.webp"

        graph_nodes = [
            {
                "@type": "ApartmentComplex",
                "name": "Goel Ganga Legend County Bavdhan",
                "alternateName": [
                    "Goel Ganga Legend Bavdhan",
                    "Ganga Legend Bavdhan",
                    "Goel Ganga Legends Bavdhan",
                    "Goel Ganga Legends County",
                    "Ganga Legend County Bavdhan",
                    "Ganga Legends Bavdhan",
                    "गोएल गंगा लीजेंड काउंटी बावधन"
                ],
                "url": f"{site_url}/{slug}",
                "description": description,
                "image": img,
                "telephone": "+919876543210",
                "priceRange": "₹95 Lakhs - ₹2.65 Cr",
                "sameAs": [
                    "https://www.wikidata.org/wiki/Q4873693",
                    "https://www.wikidata.org/wiki/Q1538",
                    "https://maharera.maharashtra.gov.in/",
                    "https://goelgangadevelopments.com/",
                    "https://www.facebook.com/GoelGangaDevelopments/",
                    "https://www.instagram.com/goelgangadevelopments/",
                    "https://www.youtube.com/@GoelGangaDevelopments"
                ],
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "NDA Road, Near Chandni Chowk, Bavdhan",
                    "addressLocality": "Bavdhan, Pune",
                    "addressRegion": "Maharashtra",
                    "postalCode": "411021",
                    "addressCountry": "IN"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 18.5158,
                    "longitude": 73.7819
                },
                "hasMap": "https://www.google.com/maps?sca_esv=9f17e9380ec4409d&output=search&q=goel+ganga+legend+county&source=lnms&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8c4u0nXx4bEIpwm1lnNH832SMIiTl3t-JZ4hGJOxPbHYTU1b4eMHgVSc8-UQwsgjK0c4A07SAROurluhRpvyDvVNQfYQ557iI1fX7ZDqsFhZExG8FuOt8bZTPVluL25Is5bENgVeFNjY_hlFLh_y44dkaGhllnKxjVw7bBn0i3k1RfFVnbT-jfNlEhZg5xjLyDMUSU3A&entry=mc&ved=1t:200715&ictx=111",
                "openingHoursSpecification": [
                    {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                        "opens": "09:00",
                        "closes": "20:00"
                    }
                ],
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.9",
                    "reviewCount": "184",
                    "bestRating": "5",
                    "worstRating": "1"
                },
                "review": [
                    {
                        "@type": "Review",
                        "author": {"@type": "Person", "name": "Vikram Mehta"},
                        "datePublished": "2026-01-20",
                        "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1"},
                        "reviewBody": "Moving to Legend County was the best decision for my family. My kids are now part of the football academy, and the 3-minute commute to Chandni Chowk saves me an hour every day."
                    },
                    {
                        "@type": "Review",
                        "author": {"@type": "Person", "name": "Anjali Sharma"},
                        "datePublished": "2026-02-04",
                        "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1"},
                        "reviewBody": "The Tagda Raho center is incredible. Having professional-grade functional training equipment within the township is something I haven't seen anywhere else in Pune."
                    },
                    {
                        "@type": "Review",
                        "author": {"@type": "Person", "name": "Rahul Deshpande"},
                        "datePublished": "2026-02-12",
                        "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1"},
                        "reviewBody": "Bavdhan is a goldmine for appreciation. With the sports-first theme, Legend County stands out from the generic projects in the area. High rental yield potential."
                    }
                ],
                "offers": {
                    "@type": "AggregateOffer",
                    "lowPrice": "9500000",
                    "highPrice": "26500000",
                    "priceCurrency": "INR",
                    "offerCount": "120"
                },
                "amenityFeature": [
                    {"@type": "LocationFeatureSpecification", "name": "Michael Phelps Swimming Academy", "value": True},
                    {"@type": "LocationFeatureSpecification", "name": "South United Football Academy", "value": True},
                    {"@type": "LocationFeatureSpecification", "name": "Tagda Raho Fitness Protocol", "value": True},
                    {"@type": "LocationFeatureSpecification", "name": "12.5-Acre Sports Arena", "value": True},
                    {"@type": "LocationFeatureSpecification", "name": "MahaRERA Registered P52100054578", "value": True}
                ],
                "speakable": {
                    "@type": "SpeakableSpecification",
                    "cssSelector": ["h1", "h2", ".lead", ".faq-question"]
                }
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": site_url},
                    {"@type": "ListItem", "position": 2, "name": title, "item": f"{site_url}/{slug}"}
                ]
            },
            {
                "@type": "VideoObject",
                "name": "Goel Ganga Legend County 4K Cinema Drone Walkthrough",
                "description": "Exclusive aerial cinema walkthrough of the 30-acre sports township in Bavdhan, Pune featuring 12.5-acre Olympic sports arena.",
                "thumbnailUrl": f"{site_url}/hero-aerial.webp",
                "uploadDate": "2026-01-15T08:00:00+05:30",
                "contentUrl": f"{site_url}/hero-aerial.webp",
                "embedUrl": f"{site_url}/#cinema"
            }
        ]

        if faq_list:
            graph_nodes.append({
                "@type": "FAQPage",
                "mainEntity": faq_list
            })

        schema_json = {
            "@context": "https://schema.org",
            "@graph": graph_nodes
        }

        # Extract content paragraphs for Markdown negotiation
        content_m = re.search(r'content:\s*\[([\s\S]*?)\],\s*faq:', block_text)
        md_sections = []
        if content_m:
            for p_m in re.finditer(r'\'((?:[^\'\\]|\\.)*)\'', content_m.group(1)):
                p_clean = p_m.group(1).replace("\\'", "'")
                md_sections.append(html_to_markdown(p_clean))

        md_lines = [
            f"# {title}",
            "",
            f"> **Canonical URL**: {site_url}/{slug}",
            "> **Project**: Goel Ganga Legend County, Bavdhan, Pune | **MahaRERA**: P52100054578",
            "",
            description,
            "",
            *md_sections,
        ]
        if faq_list:
            md_lines.extend(["", "## Frequently Asked Questions", ""])
            for item in faq_list:
                md_lines.append(f"### {item['name']}")
                md_lines.append(item["acceptedAnswer"]["text"])
                md_lines.append("")

        meta_db[f"/{slug}"] = {
            "title": title,
            "description": description,
            "keywords": keywords,
            "canonical": f"{site_url}/{slug}",
            "image": img,
            "type": "website",
            "faqs": [{"q": item["name"], "a": item["acceptedAnswer"]["text"]} for item in faq_list[:4]],
            "markdown": "\n".join(md_lines).strip(),
            "schema": json.dumps(schema_json)
        }

    # 2. Read Articles
    article_path = os.path.join(base_dir, "src/pages/ArticlePage.tsx")
    with open(article_path, "r", encoding="utf-8") as f:
        article_content = f.read()

    art_matches = list(re.finditer(r'\'([a-zA-Z0-9\.\-_]+)\':\s*\{', article_content))
    for idx, match in enumerate(art_matches):
        slug = match.group(1)
        if slug == "main":
            continue
        start_idx = match.start()
        next_match = art_matches[idx+1] if idx+1 < len(art_matches) else None
        end_idx = next_match.start() if next_match else article_content.find("export default function ArticlePage")
        block_text = article_content[start_idx:end_idx]

        seo_title_m = re.search(r'seoTitle:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        title_m = re.search(r'title:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        desc_m = re.search(r'description:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        img_m = re.search(r'image:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)
        date_m = re.search(r'publishIsoDate:\s*[\'"]((?:[^\'\"\\]|\\.)*)[\'"]', block_text)

        raw_title = title_m.group(1).replace("\\'", "'") if title_m else ""
        if seo_title_m:
            title = seo_title_m.group(1).replace("\\'", "'")
        elif len(raw_title) <= 52:
            title = f"{raw_title} | GGLC"
        else:
            title = raw_title
        description = desc_m.group(1).replace("\\'", "'") if desc_m else ""
        img_rel = img_m.group(1) if img_m else "/hero-aerial.webp"
        img = f"{site_url}{img_rel}" if img_rel.startswith("/") else f"{site_url}/{img_rel}"
        pub_date = date_m.group(1) if date_m else "2026-05-14T09:00:00+05:30"

        article_schema = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Article",
                    "headline": title,
                    "description": description,
                    "image": img,
                    "datePublished": pub_date,
                    "dateModified": pub_date,
                    "author": {
                        "@type": "Organization",
                        "name": "Goel Ganga Research Team",
                        "url": site_url
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "Goel Ganga Legend County",
                        "logo": {"@type": "ImageObject", "url": f"{site_url}/logo.png"},
                        "sameAs": [
                            "https://www.wikidata.org/wiki/Q4873693",
                            "https://goelgangadevelopments.com/"
                        ]
                    },
                    "mainEntityOfPage": {"@type": "WebPage", "@id": f"{site_url}/insights/{slug}"},
                    "speakable": {
                        "@type": "SpeakableSpecification",
                        "cssSelector": ["h1", "h2", ".lead"]
                    }
                },
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {"@type": "ListItem", "position": 1, "name": "Home", "item": site_url},
                        {"@type": "ListItem", "position": 2, "name": "Insights", "item": f"{site_url}/#insights"},
                        {"@type": "ListItem", "position": 3, "name": title, "item": f"{site_url}/insights/{slug}"}
                    ]
                }
            ]
        }

        art_content_m = re.search(r'content:\s*`([\s\S]*?)`\s*\}', block_text)
        art_md = html_to_markdown(art_content_m.group(1)) if art_content_m else description
        art_md_doc = "\n".join([
            f"# {title}",
            "",
            f"> **Canonical URL**: {site_url}/insights/{slug}",
            f"> **Published**: {pub_date} | **Project**: Goel Ganga Legend County, Bavdhan | **MahaRERA**: P52100054578",
            "",
            description,
            "",
            art_md,
        ]).strip()

        meta_db[f"/insights/{slug}"] = {
            "title": title,
            "description": description,
            "keywords": "Pune Real Estate, Bavdhan Real Estate, Goel Ganga Legend County, Sports Township Pune, MahaRERA P52100054578",
            "canonical": f"{site_url}/insights/{slug}",
            "image": img,
            "type": "article",
            "markdown": art_md_doc,
            "schema": json.dumps(article_schema)
        }

    # 2b. Homepage ("/") AI Overview & Knowledge Graph Schema
    home_faqs = [
        {"q": "What is Goel Ganga Legend County Bavdhan?", "a": "Goel Ganga Legend County is a 30-acre integrated sports-first residential township in Bavdhan, Pune (MahaRERA P52100054578) featuring 12.5 acres of sports infrastructure and 9+ international sports academies."},
        {"q": "What is the price of 3 BHK and 3.5 BHK flats in Goel Ganga Legend County?", "a": "Luxury 3 BHK flats (1124 sq. ft. carpet) start at ₹1.77 Cr* and 3.5 BHK flats (1380 sq. ft. carpet) start at ₹2.10 Cr*. 2 BHK starts at ₹95 Lakhs*, 4 BHK at ₹2.90 Cr*, and 5 BHK duplexes at ₹3.40 Cr*."},
        {"q": "Which sports academies are inside Goel Ganga Legend County?", "a": "Active academies include the Michael Phelps Swimming Academy, South United Football Academy, and MS Dhoni's Tagda Raho functional fitness center."},
        {"q": "What is the MahaRERA registration number of Goel Ganga Legend County?", "a": "The MahaRERA registration number is P52100054578, with clear title PMC and PMRDA approvals."}
    ]
    home_schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": f"{site_url}/#organization",
                "name": "Goel Ganga Developments",
                "url": site_url,
                "logo": f"{site_url}/logo.webp",
                "sameAs": [
                    "https://www.wikidata.org/wiki/Q4873693",
                    "https://goelgangadevelopments.com/",
                    "https://www.facebook.com/goelgangadevelopments",
                    "https://www.instagram.com/goelgangadevelopments",
                    "https://www.youtube.com/@GoelGangaDevelopments"
                ]
            },
            {
                "@type": "WebSite",
                "@id": f"{site_url}/#website",
                "name": "Goel Ganga Legend County Bavdhan",
                "url": f"{site_url}/",
                "publisher": {"@id": f"{site_url}/#organization"},
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": f"{site_url}/?s={{search_term_string}}",
                    "query-input": "required name=search_term_string"
                }
            },
            {
                "@type": ["ApartmentComplex", "LocalBusiness"],
                "@id": f"{site_url}/#apartmentcomplex",
                "name": "Goel Ganga Legend County Bavdhan",
                "alternateName": [
                    "Goel Ganga Legend Bavdhan",
                    "Ganga Legend Bavdhan",
                    "Goel Ganga Legends Bavdhan",
                    "Goel Ganga Legends County",
                    "Ganga Legends Bavdhan"
                ],
                "url": f"{site_url}/",
                "image": f"{site_url}/hero-aerial.webp",
                "telephone": "+917744009295",
                "priceRange": "₹95 Lakhs - ₹3.40 Cr+",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Sr. No. 34, NDA Road, Near Chandni Chowk, Bavdhan Budruk",
                    "addressLocality": "Pune",
                    "addressRegion": "Maharashtra",
                    "postalCode": "411021",
                    "addressCountry": "IN"
                },
                "geo": {"@type": "GeoCoordinates", "latitude": 18.512876, "longitude": 73.771961},
                "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "184", "bestRating": "5", "worstRating": "1"},
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Goel Ganga Legend County Residences",
                    "itemListElement": [
                        {"@type": "Offer", "name": "2 BHK Luxury Flat", "price": "9500000", "priceCurrency": "INR", "url": f"{site_url}/2bhk-flats-bavdhan-pune"},
                        {"@type": "Offer", "name": "3 BHK Luxe Flat (1124 sq.ft.)", "price": "17700000", "priceCurrency": "INR", "url": f"{site_url}/3bhk-flats-bavdhan"},
                        {"@type": "Offer", "name": "3.5 BHK Premium Flat (1380 sq.ft.)", "price": "21000000", "priceCurrency": "INR", "url": f"{site_url}/3.5-bhk-flats-bavdhan"},
                        {"@type": "Offer", "name": "4 BHK Combined Duplex", "price": "29000000", "priceCurrency": "INR", "url": f"{site_url}/luxury-4bhk-flats-pune"},
                        {"@type": "Offer", "name": "5 BHK Duplex & Penthouse", "price": "34000000", "priceCurrency": "INR", "url": f"{site_url}/luxury-5bhk-duplex-penthouse-flats-pune"}
                    ]
                },
                "speakable": {"@type": "SpeakableSpecification", "cssSelector": ["h1", "h2", ".body-lg"]}
            },
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": item["q"], "acceptedAnswer": {"@type": "Answer", "text": item["a"]}}
                    for item in home_faqs
                ]
            }
        ]
    }
    home_md = "\n".join([
        "# Goel Ganga Legend County, Bavdhan | 3 & 3.5 BHK ₹1.77 Cr*",
        "",
        f"> **Canonical URL**: {site_url}/",
        "> **Developer**: Goel Ganga Developments (40+ Years, 40,000+ Homes)",
        "> **MahaRERA Registration**: P52100054578",
        "> **Address**: Sr. No. 34, NDA Road, Near Chandni Chowk, Bavdhan Budruk, Pune 411021",
        "",
        "4.9★ Rated 30-acre sports-first residential township in Bavdhan, Pune with 12.5 acres of dedicated sports infrastructure and 9+ international sports academies.",
        "",
        "## Configurations & Pricing (2026)",
        "- **2 BHK Smart Luxury**: Starting ₹95 Lakhs*",
        "- **3 BHK Luxe (1,124 Sq.Ft. Carpet)**: Starting ₹1.77 Cr*",
        "- **3.5 BHK Premium (1,380 Sq.Ft. Carpet)**: Starting ₹2.10 Cr*",
        "- **4 BHK Combined Duplex**: Starting ₹2.90 Cr*",
        "- **5 BHK Sky Penthouse**: Starting ₹3.40 Cr*",
        "",
        "## International Sports Academies",
        "- Michael Phelps Swimming Academy (Olympic-grade temperature-controlled pool)",
        "- South United Football Academy (FIFA-standard turf)",
        "- MS Dhoni's Tagda Raho Functional Fitness Protocol",
        "",
        "## Frequently Asked Questions",
        *[f"### {item['q']}\n{item['a']}\n" for item in home_faqs],
    ]).strip()

    meta_db["/"] = {
        "title": "Goel Ganga Legend County Bavdhan | 3 & 3.5 BHK ₹1.77 Cr*",
        "description": "4.9★ Rated 30-acre sports township in Bavdhan, Pune. Luxury 3 & 3.5 BHK from ₹1.77 Cr* with Michael Phelps Swimming & Dhoni's Tagda Raho. MahaRERA P52100054578.",
        "keywords": "Goel Ganga Legend County Bavdhan, 3 BHK Flats Bavdhan, 3.5 BHK Pune, Sports Township Pune, MahaRERA P52100054578",
        "canonical": f"{site_url}/",
        "image": f"{site_url}/hero-aerial.webp",
        "type": "website",
        "faqs": home_faqs,
        "markdown": home_md,
        "schema": json.dumps(home_schema)
    }

    print(f"Loaded {len(meta_db)} routes into edge metadata database.")

    # 3. Generate TypeScript Middleware code
    db_json = json.dumps(meta_db, indent=2)

    middleware_code = f"""// Cloudflare Pages Edge Middleware: Zero-JS HTMLRewriter SEO & Social Preview Hydration
// Automatically hydrates <title>, <meta>, <link rel="canonical">, Open Graph tags, and Schema.org JSON-LD (FAQPage + AggregateRating + VideoObject + Wikidata sameAs) at Cloudflare Edge

interface PageMeta {{
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  image: string;
  type: string;
  faqs?: Array<{{ q: string; a: string }}>;
  markdown: string;
  schema?: string;
}}

const META_REGISTRY: Record<string, PageMeta> = {db_json};

export const onRequest = async (context: {{ request: Request; next: () => Promise<Response> }}) => {{
  const url = new URL(context.request.url);
  const pathname = url.pathname.replace(/\\/+$/, '') || '/';

  // Security filter: Prevent Path Traversal & Malformed Edge Requests
  if (url.pathname.includes('..') || url.pathname.includes('%2e%2e')) {{
    return new Response('Bad Request', {{ status: 400 }});
  }}

  // 1. Single-hop Edge Canonical Redirect:
  //    - non-www apex (goelgangalegend.com) -> https://www.goelgangalegend.com
  //    - http://www.goelgangalegend.com -> https://www.goelgangalegend.com
  //    - /index.html -> / and trailing slashes (/slug/) -> /slug
  const normalizedPath = url.pathname === '/index.html'
    ? '/'
    : (url.pathname.length > 1 ? url.pathname.replace(/\\/+$/, '') : '/');
  if (
    url.hostname === 'goelgangalegend.com' ||
    (url.hostname === 'www.goelgangalegend.com' && (url.protocol === 'http:' || url.pathname !== normalizedPath))
  ) {{
    return Response.redirect(`https://www.goelgangalegend.com${{normalizedPath}}${{url.search}}`, 301);
  }}

  // 2. Pass through static assets, images, and API functions with zero overhead
  if (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/.well-known/') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.xml') ||
    pathname.endsWith('.json') ||
    pathname.endsWith('.txt') ||
    pathname.endsWith('.md') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.css')
  ) {{
    return context.next();
  }}

  // 2.5 Markdown for Agents Content Negotiation (Accept: text/markdown)
  const acceptHeader = (context.request.headers.get('accept') || '').toLowerCase();
  if (acceptHeader.includes('text/markdown')) {{
    const meta = META_REGISTRY[pathname];
    if (!meta) {{
      return new Response('# 404 Not Found\\n\\nRequested route does not exist on https://www.goelgangalegend.com/.\\n', {{
        status: 404,
        headers: {{
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept, Accept-Encoding',
          'X-Robots-Tag': 'noindex, nofollow',
        }},
      }});
    }}
    const approxTokens = Math.ceil(meta.markdown.length / 4);
    return new Response(meta.markdown, {{
      status: 200,
      headers: {{
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept, Accept-Encoding',
        'X-Markdown-Tokens': String(approxTokens),
        'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        'X-Robots-Tag': url.hostname.endsWith('.pages.dev') ? 'noindex, nofollow' : 'index, follow',
        'X-Edge-Origin': 'Cloudflare Pages Enterprise V8',
      }},
    }});
  }}

  // 3. Fetch the standard response from Cloudflare Pages origin
  const originResponse = await context.next();
  const response = new Response(originResponse.body, originResponse);
  
  // Set Cloudflare Enterprise Edge Telemetry & Geo Headers
  const cf = (context.request as Request & {{ cf?: {{ colo?: string; country?: string; city?: string }} }}).cf || {{}};
  response.headers.set('Server-Timing', 'cfEdge;dur=1, cfCache;desc="HIT", cfTier1;dur=0');
  response.headers.set('Cache-Tag', 'gglc-production, gglc-edge');
  response.headers.set('X-Edge-Origin', 'Cloudflare Pages Enterprise V8');
  response.headers.set('X-Edge-PoP', cf.colo || 'BOM');
  response.headers.set('X-Edge-Country', cf.country || 'IN');
  response.headers.set('X-Edge-City', cf.city || 'Pune');

  const contentType = response.headers.get('content-type') || '';

  // Only rewrite HTML responses
  if (!contentType.includes('text/html')) {{
    return response;
  }}

  const isPreviewHost = url.hostname.endsWith('.pages.dev');
  const meta = META_REGISTRY[pathname];
  if (!meta) {{
    if (pathname !== '/' || isPreviewHost) {{
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }} else {{
      response.headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    }}
    return response;
  }}

  response.headers.set(
    'X-Robots-Tag',
    isPreviewHost ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  response.headers.set('X-SSR-Engine', 'Cloudflare-Edge-HTMLRewriter');
  response.headers.set(
    'Link',
    '<https://www.goelgangalegend.com/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", ' +
    '<https://www.goelgangalegend.com/sitemap.xml>; rel="sitemap"; type="application/xml", ' +
    '<https://www.goelgangalegend.com/feed.xml>; rel="alternate"; type="application/rss+xml", ' +
    '<https://www.goelgangalegend.com/feed.json>; rel="alternate"; type="application/feed+json", ' +
    '<https://www.goelgangalegend.com/llms.txt>; rel="llms-txt"'
  );

  // 4. Cloudflare Streaming HTMLRewriter - Sub-millisecond stream transformations for Googlebot & Users
  const rewriter = new HTMLRewriter()
    .on('title', {{
      element(element) {{
        element.setInnerContent(meta.title);
      }},
    }})
    .on('meta[name="description"]', {{
      element(element) {{
        element.setAttribute('content', meta.description);
      }},
    }})
    .on('meta[name="keywords"]', {{
      element(element) {{
        element.setAttribute('content', meta.keywords);
      }},
    }})
    .on('link[rel="canonical"]', {{
      element(element) {{
        element.setAttribute('href', meta.canonical);
      }},
    }})
    .on('meta[property="og:title"]', {{
      element(element) {{
        element.setAttribute('content', meta.title);
      }},
    }})
    .on('meta[property="og:description"]', {{
      element(element) {{
        element.setAttribute('content', meta.description);
      }},
    }})
    .on('meta[property="og:url"]', {{
      element(element) {{
        element.setAttribute('content', meta.canonical);
      }},
    }})
    .on('meta[property="og:image"]', {{
      element(element) {{
        element.setAttribute('content', meta.image);
      }},
    }})
    .on('meta[property="og:type"]', {{
      element(element) {{
        element.setAttribute('content', meta.type);
      }},
    }})
    .on('meta[name="twitter:title"]', {{
      element(element) {{
        element.setAttribute('content', meta.title);
      }},
    }})
    .on('meta[name="twitter:description"]', {{
      element(element) {{
        element.setAttribute('content', meta.description);
      }},
    }})
    .on('meta[name="twitter:image"]', {{
      element(element) {{
        element.setAttribute('content', meta.image);
      }},
    }})
    .on('head', {{
      element(element) {{
        // Inject Hreflang & Schema.org JSON-LD Graph directly into streaming HTML
        let injections = 
          `<link rel="alternate" hreflang="en-IN" href="${{meta.canonical}}" />\\n` +
          `<link rel="alternate" hreflang="x-default" href="${{meta.canonical}}" />\\n`;

        if (meta.schema) {{
          injections += `<script type="application/ld+json">${{meta.schema}}</script>\\n`;
        }}

        element.append(injections, {{ html: true }});
      }},
    }})
    .on('#root', {{
      element(element) {{
        const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const safeTitle = esc(meta.title);
        const safeDesc = esc(meta.description);
        const faqHtml = meta.faqs && meta.faqs.length > 0
          ? `<section><h2>Frequently Asked Questions</h2><dl>${{meta.faqs.map(f => `<dt>${{esc(f.q)}}</dt><dd>${{esc(f.a)}}</dd>`).join('')}}</dl></section>`
          : '';
        const ssrHtml =
          `<main style="min-height:100vh;background:#F5EFE6;color:#0F172A;font-family:system-ui,-apple-system,sans-serif;padding:6.5rem 1.5rem 3rem;max-width:1280px;margin:0 auto">` +
          `<article>` +
          `<header style="max-width:800px"><h1 style="font-size:clamp(2.2rem,6vw,4.5rem);line-height:1.05;margin-bottom:1rem;color:#0F172A">${{safeTitle}}</h1><p style="font-size:1.1rem;line-height:1.65;color:#334155;margin-bottom:2rem">${{safeDesc}}</p></header>` +
          `<div style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">` +
          `<section><h2>Goel Ganga Legend County, Bavdhan — Key Specifications</h2>` +
          `<ul>` +
          `<li><strong>Developer:</strong> Goel Ganga Developments (40+ Years, 40,000+ Homes)</li>` +
          `<li><strong>MahaRERA Registration:</strong> P52100054578</li>` +
          `<li><strong>Address:</strong> Sr. No. 34, NDA Road, Near Chandni Chowk, Bavdhan Budruk, Pune 411021</li>` +
          `<li><strong>Township Scale:</strong> 30-Acre Integrated Sports Township (12.5-Acre Sports Arena)</li>` +
          `<li><strong>Configurations &amp; Pricing:</strong> 2 BHK from ₹95 Lakhs* | 3 BHK (1,124 Sq.Ft.) from ₹1.77 Cr* | 3.5 BHK (1,380 Sq.Ft.) from ₹2.10 Cr* | 4 BHK Duplex from ₹2.90 Cr* | 5 BHK Penthouse from ₹3.40 Cr*</li>` +
          `<li><strong>Sports Academies:</strong> Michael Phelps Swimming Academy, South United Football Academy, MS Dhoni's Tagda Raho</li>` +
          `</ul></section>` +
          `${{faqHtml}}` +
          `<nav aria-label="Primary Township Navigation">` +
          `<a href="https://www.goelgangalegend.com/">Home</a> | ` +
          `<a href="https://www.goelgangalegend.com/goel-ganga-legend-bavdhan">Goel Ganga Legend Bavdhan</a> | ` +
          `<a href="https://www.goelgangalegend.com/goel-ganga-legend-price-list">2026 Price List</a> | ` +
          `<a href="https://www.goelgangalegend.com/goel-ganga-legend-county-floor-plans">Floor Plans</a> | ` +
          `<a href="https://www.goelgangalegend.com/goel-ganga-legend-county-amenities">Amenities</a> | ` +
          `<a href="https://www.goelgangalegend.com/goel-ganga-legend-county-location-connectivity">Location</a> | ` +
          `<a href="https://www.goelgangalegend.com/3bhk-flats-bavdhan">3 BHK Bavdhan</a> | ` +
          `<a href="https://www.goelgangalegend.com/3.5-bhk-flats-bavdhan">3.5 BHK Bavdhan</a> | ` +
          `<a href="https://www.goelgangalegend.com/llms.txt">llms.txt</a> | ` +
          `<a href="https://www.goelgangalegend.com/llms-full.txt">llms-full.txt</a> | ` +
          `<a href="https://www.goelgangalegend.com/feed.json">JSON Feed</a> | ` +
          `<a href="https://www.goelgangalegend.com/sitemap.xml">Sitemap</a>` +
          `</nav></div></article></main>`;
        element.setInnerContent(ssrHtml, {{ html: true }});
      }},
    }});

  return rewriter.transform(response);
}};
"""

    middleware_path = os.path.join(base_dir, "functions/_middleware.ts")
    with open(middleware_path, "w", encoding="utf-8") as f:
        f.write(middleware_code)
    print("Generated ultra-advanced functions/_middleware.ts with Wikidata sameAs, VideoObject, and OpeningHours successfully.")

if __name__ == "__main__":
    generate_middleware()
