import { NextRequest, NextResponse } from 'next/server'

const globalAny: any = globalThis
const journalEntries: Array<any> = globalAny.__journalStore || []
globalAny.__journalStore = journalEntries

export async function GET() {
  try {
    // Return all journal entries with mock user and project data for demo
    const entriesWithData = journalEntries.map(entry => ({
      ...entry,
      user: {
        name: 'Demo User',
        avatar: null,
      },
      project: {
        id: entry.projectId || 'demo-project',
        title: 'Demo Project',
      },
    }))

    // Sort by created date, most recent first
    entriesWithData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json(entriesWithData)
  } catch (error) {
    console.error('Error fetching journal feed:', error)
    return NextResponse.json({ error: 'Failed to fetch journal entries' }, { status: 500 })
  }
}
