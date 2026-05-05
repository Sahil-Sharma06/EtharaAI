import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes that don't need auth
  const publicRoutes = ['/auth/login', '/auth/register', '/api/auth', '/api/health']
  
  // Check if it's a public route
  const isPublicRoute = publicRoutes.some((route) => {
    if (route === '/api/auth') {
      return pathname.startsWith('/api/auth')
    }
    return pathname === route
  })

  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Check for dashboard and protected API routes
  const isDashboardRoute = pathname.startsWith('/dashboard')
  const isProtectedApiRoute = pathname.startsWith('/api') && !pathname.startsWith('/api/auth') && !pathname.startsWith('/api/health')

  if (isDashboardRoute || isProtectedApiRoute) {
    const secret = process.env.NEXTAUTH_SECRET

    if (!secret) {
      return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 })
    }

    const token = await getToken({ req: request, secret })

    if (!token) {
      if (isDashboardRoute) {
        const loginUrl = new URL('/auth/login', request.url)
        return NextResponse.redirect(loginUrl)
      } else {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
