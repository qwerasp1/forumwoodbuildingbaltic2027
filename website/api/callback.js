// GitHub OAuth callback for Decap CMS (serverless function on Vercel).
// Exchanges the temporary code for an access token and hands it back to the
// CMS popup window via postMessage (the protocol Decap expects).
export default async function handler(req, res) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;

  const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
  const code = url.searchParams.get('code');

  let token = '';
  try {
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
    });
    const data = await tokenResponse.json();
    token = data.access_token || '';
  } catch {
    token = '';
  }

  const payload = JSON.stringify({ token, provider: 'github' });
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><title>Authorizing…</title></head>
<body>
<script>
  (function () {
    function receiveMessage(message) {
      window.opener.postMessage(
        'authorization:github:success:${payload}',
        message.origin
      );
      window.removeEventListener('message', receiveMessage, false);
    }
    window.addEventListener('message', receiveMessage, false);
    window.opener.postMessage('authorizing:github', '*');
  })();
</script>
</body></html>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(html);
}
