import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Public access enabled: no auth redirect.
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/projects/:path*', '/api/projects/:path*'],
}
