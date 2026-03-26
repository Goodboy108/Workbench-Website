import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const authToken = req.cookies.get('auth_token')?.value

    if (!authToken) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Decode the session token (in production, use proper session management)
    const userData = JSON.parse(Buffer.from(authToken, 'base64').toString())

    return NextResponse.json({
      id: userData.id,
      name: userData.name || userData.username,
      email: userData.email,
      avatar: userData.avatar_url,
    })
  } catch (error) {
    console.error('Error fetching current user:', error)
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 })
  }
}
