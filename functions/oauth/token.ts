// Cloudflare Pages Function: /oauth/token
// OAuth 2.0 token endpoint

export const onRequestPost = async () => {
  return new Response(
    JSON.stringify({
      error: 'unauthorized_client',
      error_description: 'Register an agent client via sales@goelgangalegend.com to obtain OAuth client credentials.',
    }),
    {
      status: 400,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
};
