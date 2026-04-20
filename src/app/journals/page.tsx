'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface JournalEntry {
  id: string
  title: string
  content: string
  imageUrl: string
  hoursSpent: number
  createdAt: string
  project: {
    id: string
    title: string
  }
  user: {
    name: string
    avatar: string | null
  }
}

export default function JournalsFeedPage() {
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchJournalEntries = async () => {
      try {
        const res = await fetch('/api/feed/journals')
        if (res.ok) {
          const data = await res.json()
          setJournalEntries(data)
        }
      } catch (error) {
        console.error('Failed to fetch journal entries:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchJournalEntries()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-gray-800">Loading journal entries...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary-gradient">
      {/* Navigation */}
      <nav className="border-b-2 border-gray-600 bg-slate-800/90 backdrop-blur-sm shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-3xl font-bold text-white">Workbench</h1>
          <div className="flex gap-4">
            <Link href="/" className="btn btn-secondary">
              Home
            </Link>
            <Link href="/explore" className="btn btn-secondary">
              Explore
            </Link>
            <Link href="/market" className="btn btn-secondary">
              Market
            </Link>
            <Link href="/dashboard" className="btn btn-secondary">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">Recent Journal Entries</h2>
          <p className="text-gray-600 text-lg">See what other makers have been working on</p>
        </div>

        {journalEntries.length === 0 ? (
          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-8 text-center shadow-lg">
            <p className="text-gray-600 mb-4 text-lg">No journal entries yet</p>
            <Link href="/projects/new" className="btn btn-primary">
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {journalEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-card-gradient rounded-2xl border-2 border-gray-600 overflow-hidden hover:border-blue-300 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                {/* Journal Image */}
                {entry.imageUrl && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={entry.imageUrl}
                      alt={entry.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Journal Content */}
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    {entry.user.avatar && (
                      <img
                        src={entry.user.avatar}
                        alt={entry.user.name}
                        className="w-10 h-10 rounded-full mr-3 border-2 border-gray-600"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-600">{entry.user.name}</p>
                      <p className="text-xs text-gray-500">{formatDate(entry.createdAt)}</p>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{entry.title}</h3>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                    {entry.content}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500">
                        Project: <span className="text-blue-600 font-medium">{entry.project.title}</span>
                      </span>
                      {entry.hoursSpent > 0 && (
                        <span className="text-gray-500">{entry.hoursSpent}h worked</span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/projects/${entry.project.id}`}
                    className="inline-block mt-4 text-blue-600 font-medium text-sm hover:underline"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
