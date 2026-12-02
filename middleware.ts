import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from '@/lib/session-cookie'

const PROTECTED_PATHS = ['/compte', '/panier', '/commander']

function isProtectedPath(pathname: string) {
  return PROTECTED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}

/**
 * Contrôle rapide : sans cookie de session, on renvoie vers la connexion.
 * La validité réelle de la session est vérifiée côté serveur par `getCurrentUser()`.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (isProtectedPath(pathname) && !request.cookies.has(SESSION_COOKIE)) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/login'
    url.search = ''
    url.searchParams.set('next', pathname)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
