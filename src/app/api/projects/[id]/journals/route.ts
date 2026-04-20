import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Global store for demo purposes
const globalAny: any = globalThis
const journalEntries: Array<any> = globalAny.__journalStore || []
globalAny.__journalStore = journalEntries

// GET /api/projects/[id]/journals - Get all journal entries for a project
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id

    const journalEntries = await prisma.journalEntry.findMany({
      where: { projectId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(journalEntries)
  } catch (error) {
    console.error('Error fetching journal entries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch journal entries' },
      { status: 500 }
    )
  }
}

// POST /api/projects/[id]/journals - Create a new journal entry
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id
    const body = await request.json()
    const { title, content, hoursSpent, imageUrl, userId } = body

    if (!title || !content || !imageUrl) {
      return NextResponse.json(
        { error: 'Title, content, and an image are required' },
        { status: 400 }
      )
    }

    // Verify the project exists
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    })

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    // Use provided userId or fallback to a default for demo
    const userIdToUse = userId || 'demo-user'

    const journalEntry = await prisma.journalEntry.create({
      data: {
        projectId,
        userId: userIdToUse,
        title,
        content,
        imageUrl,
        hoursSpent: hoursSpent || 0,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    })

    // Also store in global store for the feed
    journalEntries.push({
      ...journalEntry,
      projectId,
    })

    return NextResponse.json(journalEntry, { status: 201 })
  } catch (error) {
    console.error('Error creating journal entry:', error)
    return NextResponse.json(
      { error: 'Failed to create journal entry' },
      { status: 500 }
    )
  }
}