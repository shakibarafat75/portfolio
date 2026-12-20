import { NextResponse, type NextRequest } from 'next/server'

/**
 * CMS login, step 2: GitHub sends the person back here. We swap the code for a token
 * and hand it to the CMS window (Decap's login message format).
 * Needs OAUTH_GITHUB_CLIENT_ID and OAUTH_GITHUB_CLIENT_SECRET in Vercel's Environment Variables.
 */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const state = request.nextUrl.searchParams.get('state')
  const saved = request.cookies.get('cms_oauth_state')?.value

  let status: 'success' | 'error' = 'error'
  let content: Record<string, string> = { error: 'Login failed. Please try again.' }

  if (code && state && saved && state === saved) {
    try {
      const r = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: process.env.OAUTH_GITHUB_CLIENT_ID,
          client_secret: process.env.OAUTH_GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${request.nextUrl.origin}/api/auth/callback`,
        }),
      })
      const data = await r.json()
      if (data.access_token) {
        status = 'success'
        content = { token: data.access_token, provider: 'github' }
      } else {
        content = { error: data.error_description || 'GitHub did not return a token.' }
      }
    } catch {
      content = { error: 'Could not reach GitHub. Please try again.' }
    }
  }

  // Only the CMS on this same website may receive the token
  const message = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, "\\u003c")
  const origin = JSON.stringify(request.nextUrl.origin)
  const html = `<!doctype html><html><body><script>
(function () {
  function receive(e) {
    if (e.origin !== ${origin}) return
    window.opener.postMessage(${message}, e.origin)
    window.removeEventListener('message', receive)
  }
  window.addEventListener('message', receive)
  window.opener.postMessage('authorizing:github', ${origin})
})()
</script></body></html>`

  const res = new NextResponse(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  res.cookies.delete({ name: 'cms_oauth_state', path: '/api/auth' })
  return res
}
