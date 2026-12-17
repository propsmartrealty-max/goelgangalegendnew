---
name: property-enquiry
description: Query 2, 3, 3.5, 4 & 5 BHK configurations, 2026 pricing, MahaRERA P52100054578 compliance, and submit buyer enquiries for Goel Ganga Legend County, Bavdhan, Pune.
---

# Goel Ganga Legend County, Bavdhan — Property & Enquiry Skill

Use this skill to retrieve verified project specifications, pricing, sports academy details, and submit buyer site-visit enquiries for **Goel Ganga Legend County, Bavdhan, Pune** (MahaRERA: `P52100054578`).

## Endpoints
- **MCP Streamable HTTP**: `POST https://www.goelgangalegend.com/mcp`
  - `tools/call` → `get_project_overview`
  - `tools/call` → `check_maharera_compliance`
- **Property XML Feed**: `GET https://www.goelgangalegend.com/api/google-property-feed`
- **Submit Lead / Site Visit**: `POST https://www.goelgangalegend.com/api/lead`
  - Body: `{"name": "string", "phone": "string", "email": "string", "configuration": "3 BHK"}`
- **Full Knowledge Base**: `GET https://www.goelgangalegend.com/llms-full.txt`
