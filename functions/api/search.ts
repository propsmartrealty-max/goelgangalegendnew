// Cloudflare Pages Function: /api/search
// Structured JSON & Markdown search endpoint for AI agents and OpenSearch clients

const SEARCH_INDEX = [
  { title: 'Goel Ganga Legend County, Bavdhan — Official Township', url: 'https://www.goelgangalegend.com/', summary: '30-acre sports-first residential township in Bavdhan, Pune (MahaRERA P52100054578). 2, 3, 3.5, 4 & 5 BHK from ₹95L* to ₹3.40 Cr*.' },
  { title: 'Goel Ganga Legend Bavdhan — Official Dossier', url: 'https://www.goelgangalegend.com/goel-ganga-legend-bavdhan', summary: 'Complete overview, configuration table, Michael Phelps Swimming Academy, Dhoni Tagda Raho, and MahaRERA P52100054578.' },
  { title: 'Goel Ganga Legend Bavdhan Price List [2026]', url: 'https://www.goelgangalegend.com/goel-ganga-legend-price-list', summary: '2 BHK ₹95L*, 3 BHK (1124 sq.ft.) ₹1.77 Cr*, 3.5 BHK (1380 sq.ft.) ₹2.10 Cr*, 4 BHK ₹2.90 Cr*, 5 BHK ₹3.40 Cr*.' },
  { title: 'Goel Ganga Legend County Floor Plans [2026]', url: 'https://www.goelgangalegend.com/goel-ganga-legend-county-floor-plans', summary: 'Vastu-compliant 2, 3, 3.5, 4 & 5 BHK RERA carpet layouts with NDA hill & stadium views.' },
  { title: 'Goel Ganga Legend County Amenities & Sports Arena', url: 'https://www.goelgangalegend.com/goel-ganga-legend-county-amenities', summary: '12.5-acre sports infrastructure, Michael Phelps Swimming, South United Football, Tagda Raho, Living Blueprint™.' },
  { title: 'Goel Ganga Legend County Location & Connectivity', url: 'https://www.goelgangalegend.com/goel-ganga-legend-county-location-connectivity', summary: 'Sr. No. 34, NDA Road, Bavdhan Budruk, Pune 411021. 3 mins Chandni Chowk, 5 mins Kothrud, 15 mins Hinjewadi.' },
  { title: 'Goel Ganga Legend Bavdhan Reviews & Possession', url: 'https://www.goelgangalegend.com/goel-ganga-legend-reviews-possession', summary: '4.9★ rating (184+ reviews), Mivan construction quality, and MahaRERA P52100054578 milestones.' },
  { title: '3 BHK Flats in Bavdhan Pune — Legend County', url: 'https://www.goelgangalegend.com/3bhk-flats-bavdhan', summary: '1,124 sq.ft. usable carpet 3 BHK Luxe residences starting ₹1.77 Cr*.' },
  { title: '3.5 BHK Flats in Bavdhan Pune — Legend County', url: 'https://www.goelgangalegend.com/3.5-bhk-flats-bavdhan', summary: '1,380 sq.ft. carpet 3.5 BHK Premium residences with private WFH study starting ₹2.10 Cr*.' },
  { title: 'MahaRERA Legal Due Diligence (P52100054578)', url: 'https://www.goelgangalegend.com/insights/maharera-legal-due-diligence-p52100054578', summary: 'Step-by-step MahaRERA P52100054578 verification, PMC/PMRDA sanctions, and SBI/HDFC/ICICI approvals.' },
];

export const onRequestGet = async (context: { request: Request }) => {
  const url = new URL(context.request.url);
  const q = (url.searchParams.get('q') || url.searchParams.get('query') || '').trim().toLowerCase();

  const matches = q
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.url.toLowerCase().includes(q)
      )
    : SEARCH_INDEX;

  return new Response(
    JSON.stringify({
      query: q,
      total: matches.length,
      project: 'Goel Ganga Legend County, Bavdhan, Pune',
      maharera: 'P52100054578',
      results: matches.length > 0 ? matches : SEARCH_INDEX.slice(0, 5),
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600',
      },
    }
  );
};
