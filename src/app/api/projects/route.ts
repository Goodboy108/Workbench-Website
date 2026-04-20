import { NextRequest, NextResponse } from 'next/server'

const globalAny: any = globalThis
const projects: Array<any> = globalAny.__projectStore || []
globalAny.__projectStore = projects

export async function GET() {
  try {
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const project = {
      id: crypto.randomUUID(),
      title: data.title || 'Untitled Project',
      description: data.description || '',
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
    }

    projects.push(project)
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}

