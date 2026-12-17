# auth.md — Authentication & Agent Access Policy (Goel Ganga Legend County, Bavdhan)

## Public Read-Only Endpoints (No Authentication Required)
All informational, discovery, SEO, and property inventory endpoints for **Goel Ganga Legend County, Bavdhan, Pune** (MahaRERA `P52100054578`) are publicly accessible without credentials:
- `GET /` and all 48 HTML/Markdown routes (`Accept: text/markdown`)
- `GET /llms.txt` and `GET /llms-full.txt`
- `GET /sitemap.xml`, `GET /feed.xml`, `GET /feed.json`, `GET /api/google-property-feed`
- `GET /api/search?q=<query>`
- `POST /mcp` (`tools/list`, `tools/call`) and `POST /a2a`

## OAuth 2.0 / OIDC Discovery (Optional Agent Identity)
- Metadata: `https://www.goelgangalegend.com/.well-known/openid-configuration`
- Protected Resource: `https://www.goelgangalegend.com/.well-known/oauth-protected-resource`
- Contact for partner credentials: `sales@goelgangalegend.com`
