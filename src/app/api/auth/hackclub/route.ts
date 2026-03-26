import { NextResponse } from 'next/server'

export async function GET() {
  const state = Math.random().toString(36).substring(7)

  const params = new URLSearchParams({
    client_id: process.env.HACKCLUB_CLIENT_ID || '',
    redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback`,
    response_type: 'code',
    scope: 'user:email',
    state,
  })

  const response = NextResponse.redirect(
    `https://hackclub.com/oauth/authorize?${params.toString()}`
  )
  response.cookies.set('oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 10, // 10 minutes
  })

  return response
}
