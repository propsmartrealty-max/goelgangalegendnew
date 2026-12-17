// Cloudflare Pages Function: /mcp
// Streamable HTTP MCP Endpoint for Goel Ganga Legend County, Bavdhan (MahaRERA P52100054578)

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
};

const CONFIG_DATA = {
  project: 'Goel Ganga Legend County, Bavdhan, Pune',
  developer: 'Goel Ganga Developments (40+ Years, 40,000+ Homes)',
  maharera: 'P52100054578',
  address: 'Sr. No. 34, NDA Road, Near Chandni Chowk, Bavdhan Budruk, Pune 411021',
  scale: '30-Acre Integrated Sports Township (12.5-Acre Sports Arena)',
  configurations: [
    { type: '2 BHK', carpetSqFt: 780, startingPrice: '₹95 Lakhs*', url: 'https://www.goelgangalegend.com/2bhk-flats-bavdhan-pune' },
    { type: '3 BHK', carpetSqFt: 1124, startingPrice: '₹1.77 Cr*', url: 'https://www.goelgangalegend.com/3bhk-flats-bavdhan' },
    { type: '3.5 BHK', carpetSqFt: 1380, startingPrice: '₹2.10 Cr*', url: 'https://www.goelgangalegend.com/3.5-bhk-flats-bavdhan' },
    { type: '4 BHK Duplex', carpetSqFt: 2150, startingPrice: '₹2.90 Cr*', url: 'https://www.goelgangalegend.com/luxury-4bhk-flats-pune' },
    { type: '5 BHK Penthouse', carpetSqFt: 2650, startingPrice: '₹3.40 Cr*', url: 'https://www.goelgangalegend.com/luxury-5bhk-duplex-penthouse-flats-pune' },
  ],
  sportsAcademies: [
    'Michael Phelps Swimming Academy',
    'South United Football Academy',
    "MS Dhoni's Tagda Raho Functional Fitness Center",
  ],
};

export const onRequestOptions = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const onRequestGet = async () => {
  return new Response(
    JSON.stringify({
      name: 'goel-ganga-legend-county-mcp',
      version: '1.0.0',
      transport: 'streamable-http',
      serverCard: 'https://www.goelgangalegend.com/.well-known/mcp/server-card.json',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
    }
  );
};

export const onRequestPost = async (context: { request: Request }) => {
  let req: JsonRpcRequest;
  try {
    req = (await context.request.json()) as JsonRpcRequest;
  } catch {
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }),
      { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
    );
  }

  const id = req.id ?? null;
  const method = req.method || '';

  if (method === 'initialize') {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-03-26',
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false }, prompts: { listChanged: false } },
          serverInfo: { name: 'goel-ganga-legend-county-mcp', version: '1.0.0' },
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
    );
  }

  if (method === 'tools/list') {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'get_project_overview',
              description: 'Get official 2026 configurations, RERA carpet areas, pricing, and sports academies for Goel Ganga Legend County, Bavdhan.',
              inputSchema: { type: 'object', properties: { configuration: { type: 'string' } } },
            },
            {
              name: 'check_maharera_compliance',
              description: 'Verify MahaRERA registration P52100054578 and bank approvals.',
              inputSchema: { type: 'object', properties: {} },
            },
          ],
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
    );
  }

  if (method === 'tools/call') {
    const toolName = String((req.params as { name?: string })?.name || '');
    if (toolName === 'check_maharera_compliance') {
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{
              type: 'text',
              text: JSON.stringify({
                maharera: 'P52100054578',
                sanctions: ['PMC', 'PMRDA'],
                bankApprovals: ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Bank of Baroda'],
                verifyUrl: 'https://maharera.maharashtra.gov.in/',
              }),
            }],
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
      );
    }
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(CONFIG_DATA) }] },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
    );
  }

  return new Response(
    JSON.stringify({ jsonrpc: '2.0', id, result: {} }),
    { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
  );
};
