import { NextResponse, type NextRequest } from 'next/server'
import { isLocalizedPath, LOCALE_HEADER, splitLocalePath } from '@/lib/locale-routes'

// /ar/<page> renders Arabic: rewrite known localized routes to the English path, and keep
// dedicated /ar/... routes (Qatar, UAE, Saudi) on their own files with an Arabic locale header.
export function proxy(request: NextRequest) {
  const { locale, path } = splitLocalePath(request.nextUrl.pathname)
  const requestHeaders = new Headers(request.headers)
  if (locale === 'ar') {
    requestHeaders.set(LOCALE_HEADER, 'ar')
    if (isLocalizedPath(path)) {
      const url = request.nextUrl.clone()
      url.pathname = path
      return NextResponse.rewrite(url, { request: { headers: requestHeaders } })
    }
    return NextResponse.next({ request: { headers: requestHeaders } })
  }
  requestHeaders.set(LOCALE_HEADER, 'en')
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/|backend/|\\.well-known/|.*\\.[A-Za-z0-9]+$).*)'],
}
