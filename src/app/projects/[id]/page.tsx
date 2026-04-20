'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface JournalEntry {
  id: string
  title: string
  content: string
  hoursSpent: number
  createdAt: string
  user: {
    name: string
    avatar: string | null
  }
}

export default function ProjectDetail() {
  const params = useParams()
  const projectId = params.id as string
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([])
  const [journalLoading, setJournalLoading] = useState(true)
  const [showJournalForm, setShowJournalForm] = useState(false)
  const [newEntry, setNewEntry] = useState({ title: '', content: '', hoursSpent: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/projects/${projectId}`)
        if (res.ok) {
          const data = await res.json()
          setProject(data)
        }
      } catch (error) {
        console.error('Failed to fetch project:', error)
      } finally {
        setLoading(false)
      }
    }

    const fetchJournalEntries = async () => {
      try {
        const res = await fetch(`/api/projects/${projectId}/journals`)
        if (res.ok) {
          const data = await res.json()
          setJournalEntries(data)
        }
      } catch (error) {
        console.error('Failed to fetch journal entries:', error)
      } finally {
        setJournalLoading(false)
      }
    }

    if (projectId) {
      fetchProject()
      fetchJournalEntries()
    }
  }, [projectId])

  const handleJournalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newEntry.title || !newEntry.content) return

    setSubmitting(true)
    try {
      const res = await fetch(`/api/projects/${projectId}/journals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newEntry.title,
          content: newEntry.content,
          hoursSpent: parseFloat(newEntry.hoursSpent) || 0,
        }),
      })

      if (res.ok) {
        const entry = await res.json()
        setJournalEntries([entry, ...journalEntries])
        setNewEntry({ title: '', content: '', hoursSpent: '' })
        setShowJournalForm(false)
      }
    } catch (error) {
      console.error('Failed to create journal entry:', error)
    } finally {
      setSubmitting(false)
    }
  }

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
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-light">Loading project...</div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-dark">
        <nav className="border-b border-gray-700 bg-dark">
          <div className="container flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-primary">Workbench</h1>
            <Link href="/projects" className="btn btn-secondary">
              Back to Projects
            </Link>
          </div>
        </nav>
        <div className="container py-8">
          <div className="text-center">
            <p className="text-gray-400 mb-4">Project not found</p>
            <Link href="/projects" className="btn btn-primary">
              Back to Projects
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <nav className="border-b border-gray-700 bg-dark">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold text-primary">Workbench</h1>
          <div className="flex gap-4">
            <Link href="/projects" className="btn btn-secondary">
              Back to Projects
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8 max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-4xl font-bold text-light">{project.title}</h1>
            <span className={`text-sm font-semibold px-4 py-2 rounded ${
              project.status === 'ACCEPTED' ? 'bg-green-900 text-green-200' :
              project.status === 'REJECTED' ? 'bg-red-900 text-red-200' :
              project.status === 'SUBMITTED' ? 'bg-blue-900 text-blue-200' :
              'bg-gray-700 text-gray-300'
            }`}>
              {project.status || 'DRAFT'}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-6">
          <h2 className="text-xl font-bold text-light mb-4">Description</h2>
          <p className="text-gray-300 whitespace-pre-wrap">{project.description || 'No description provided'}</p>
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-light mb-4">Files</h2>
            <div className="text-gray-400 text-center py-8">
              <p>No files uploaded yet</p>
              <button className="text-primary hover:underline mt-2">Upload files</button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-light">Journal Entries</h2>
              <button
                onClick={() => setShowJournalForm(!showJournalForm)}
                className="btn btn-primary text-sm px-4 py-2"
              >
                {showJournalForm ? 'Cancel' : 'Add Entry'}
              </button>
            </div>

            {/* Journal Entry Form */}
            {showJournalForm && (
              <form onSubmit={handleJournalSubmit} className="mb-6 p-4 bg-gray-700 rounded-lg">
                <div className="mb-4">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-600 text-light rounded border border-gray-500 focus:border-primary focus:outline-none"
                    placeholder="What did you work on?"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Description
                  </label>
                  <textarea
                    value={newEntry.content}
                    onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-600 text-light rounded border border-gray-500 focus:border-primary focus:outline-none h-32"
                    placeholder="Describe what you accomplished..."
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Hours Spent
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={newEntry.hoursSpent}
                    onChange={(e) => setNewEntry({ ...newEntry, hoursSpent: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-600 text-light rounded border border-gray-500 focus:border-primary focus:outline-none"
                    placeholder="0"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full"
                >
                  {submitting ? 'Saving...' : 'Save Entry'}
                </button>
              </form>
            )}

            {/* Journal Entries List */}
            {journalLoading ? (
              <div className="text-gray-400 text-center py-8">Loading entries...</div>
            ) : journalEntries.length === 0 ? (
              <div className="text-gray-400 text-center py-8">
                <p>No journal entries yet</p>
                <p className="text-sm mt-2">Track your progress by adding journal entries</p>
              </div>
            ) : (
              <div className="space-y-4">
                {journalEntries.map((entry) => (
                  <div key={entry.id} className="border border-gray-600 rounded-lg p-4 hover:bg-gray-700/50 transition">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-light">{entry.title}</h3>
                      <span className="text-sm text-gray-400">
                        {entry.hoursSpent > 0 && `${entry.hoursSpent}h`}
                      </span>
                    </div>
                    <p className="text-gray-300 whitespace-pre-wrap mb-3">{entry.content}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      {entry.user.avatar && (
                        <img
                          src={entry.user.avatar}
                          alt={entry.user.name}
                          className="w-6 h-6 rounded-full mr-2"
                        />
                      )}
                      <span>{entry.user.name}</span>
                      <span className="mx-2">•</span>
                      <span>{formatDate(entry.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-light mb-4">Reviews</h2>
            <div className="text-gray-400 text-center py-8">
              <p>No reviews yet</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button className="btn btn-primary px-6 py-2">
            Edit Project
          </button>
          <button className="btn btn-secondary px-6 py-2">
            Delete Project
          </button>
        </div>
      </div>
    </div>
  )
}
