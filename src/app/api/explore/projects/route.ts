import { NextRequest, NextResponse } from 'next/server'

const globalAny: any = globalThis
const projects: Array<any> = globalAny.__projectStore || []
globalAny.__projectStore = projects

export async function GET() {
  try {
    // Return all projects with mock user data for demo
    const projectsWithUsers = projects.map(project => ({
      ...project,
      user: {
        name: 'Demo User',
        avatar: null,
      },
    }))

    return NextResponse.json(projectsWithUsers)
  } catch (error) {
    console.error('Error fetching explore projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}
