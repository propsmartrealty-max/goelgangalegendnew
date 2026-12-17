// Cloudflare Pages Function: /api/health
// RFC 9727 API Catalog health status endpoint

export const onRequestGet = async () => {
  return new Response(
    JSON.stringify({
      status: 'pass',
      service: 'Goel Ganga Legend County, Bavdhan API',
      maharera: 'P52100054578',
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-cache, max-age=0',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
};
