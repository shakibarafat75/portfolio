import { NextResponse, type NextRequest } from 'next/server'

// বাংলা ডিফল্ট: shakib.info.bd/about → ভেতরে /bn/about দেখায়
// English: shakib.info.bd/en/about
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/bn' || pathname.startsWith('/bn/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/^\/bn/, '') || '/'
    return NextResponse.redirect(url)
  }
  if (pathname === '/en' || pathname.startsWith('/en/')) return NextResponse.next()
  const url = request.nextUrl.clone()
  url.pathname = `/bn${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!api|studio|_next|favicon.ico|icon|robots.txt|sitemap.xml|.*\\..*).*)'],
}
