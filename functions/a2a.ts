// Cloudflare Pages Function: /a2a
// A2A JSON-RPC Endpoint for Goel Ganga Legend County, Bavdhan (MahaRERA P52100054578)

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};

export const onRequestOptions = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const onRequestGet = async () => {
  return new Response(
    JSON.stringify({
      agent: 'Goel Ganga Legend County, Bavdhan Agent',
      version: '1.0.0',
      agentCard: 'https://www.goelgangalegend.com/.well-known/agent-card.json',
      maharera: 'P52100054578',
    }),
    { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
  );
};

export const onRequestPost = async (context: { request: Request }) => {
  let body: { id?: string | number | null; method?: string };
  try {
    body = (await context.request.json()) as { id?: string | number | null; method?: string };
  } catch {
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }),
      { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
    );
  }

  return new Response(
    JSON.stringify({
      jsonrpc: '2.0',
      id: body.id ?? null,
      result: {
        status: { state: 'completed' },
        artifacts: [
          {
            parts: [
              {
                type: 'text',
                text: 'Goel Ganga Legend County, Bavdhan (MahaRERA P52100054578) offers 2 BHK from ₹95L*, 3 BHK (1,124 sq.ft.) from ₹1.77 Cr*, and 3.5 BHK (1,380 sq.ft.) from ₹2.10 Cr* with 12.5 acres of sports academies.',
              },
            ],
          },
        ],
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS } }
  );
};
