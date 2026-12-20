import { NextResponse, type NextRequest } from 'next/server'

/**
 * CMS login, step 1: send the person to GitHub to sign in.
 * Needs OAUTH_GITHUB_CLIENT_ID (from the GitHub OAuth App) in Vercel's Environment Variables.
 */
export function GET(request: NextRequest) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID
  if (!clientId) return new NextResponse('CMS login is not set up yet (OAUTH_GITHUB_CLIENT_ID is missing).', { status: 500 })

  const state = crypto.randomUUID()
  const url = new URL('https://github.com/login/oauth/authorize')
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('redirect_uri', `${request.nextUrl.origin}/api/auth/callback`)
  url.searchParams.set('scope', request.nextUrl.searchParams.get('scope') || 'repo,user')
  url.searchParams.set('state', state)

  const res = NextResponse.redirect(url)
  res.cookies.set('cms_oauth_state', state, { httpOnly: true, secure: true, sameSite: 'lax', path: '/api/auth', maxAge: 600 })
  return res
}
