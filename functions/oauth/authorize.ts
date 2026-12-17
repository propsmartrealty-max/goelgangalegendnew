// Cloudflare Pages Function: /oauth/authorize
// OAuth 2.0 / OIDC authorization endpoint

export const onRequestGet = async (context: { request: Request }) => {
  const url = new URL(context.request.url);
  const redirectUri = url.searchParams.get('redirect_uri');
  const state = url.searchParams.get('state') || '';

  return new Response(
    JSON.stringify({
      error: 'interaction_required',
      error_description: 'Public property feeds and MCP tools do not require user login; buyer enquiry authorization uses interactive consent.',
      redirect_uri: redirectUri,
      state,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
};
