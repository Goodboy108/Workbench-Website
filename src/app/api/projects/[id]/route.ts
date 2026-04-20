import { NextRequest, NextResponse } from 'next/server'

const globalAny: any = globalThis
const projects: Array<any> = globalAny.__projectStore || []
globalAny.__projectStore = projects

export async function GET(req: NextRequest) {
  const { pathname } = new URL(req.url)
  const id = pathname.split('/').pop()
  const project = projects.find((project) => project.id === id)

  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 })
  }

  return NextResponse.json(project)
}
