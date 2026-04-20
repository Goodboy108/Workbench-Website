'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface JournalEntry {
  id: string
  title: string
  content: string
  imageUrl: string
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
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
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

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null
    setSelectedImage(file)

    if (file) {
      setImagePreview(URL.createObjectURL(file))
    } else {
      setImagePreview('')
    }
  }

  const uploadImage = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    const uploadRes = await fetch('/api/uploads', {
      method: 'POST',
      body: formData,
    })

    if (!uploadRes.ok) {
      throw new Error('Image upload failed')
    }

    const uploadData = await uploadRes.json()
    return uploadData.fileUrl as string
  }

  const handleJournalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newEntry.title || !newEntry.content || !selectedImage) return

    setSubmitting(true)
    try {
      const imageUrl = await uploadImage(selectedImage)

      const res = await fetch(`/api/projects/${projectId}/journals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newEntry.title,
          content: newEntry.content,
          hoursSpent: parseFloat(newEntry.hoursSpent) || 0,
          imageUrl,
        }),
      })

      if (res.ok) {
        const entry = await res.json()
        setJournalEntries([entry, ...journalEntries])
        setNewEntry({ title: '', content: '', hoursSpent: '' })
        setSelectedImage(null)
        setImagePreview('')
        setShowJournalForm(false)
      } else {
        const errorData = await res.json()
        throw new Error(errorData?.error || 'Failed to create journal entry')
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
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-gray-800">Loading project...</div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-primary-gradient">
        <nav className="border-b-2 border-gray-600 bg-slate-800/80 backdrop-blur-sm shadow-sm">
          <div className="container flex items-center justify-between h-16">
            <h1 className="text-2xl font-serif font-bold text-warm-dark">Workbench</h1>
            <Link href="/projects" className="btn btn-secondary">
              Back to Projects
            </Link>
          </div>
        </nav>
        <div className="container py-8">
          <div className="text-center">
            <p className="text-warm-dark/70 mb-4 text-lg">Project not found</p>
            <Link href="/projects" className="btn btn-primary">
              Back to Projects
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary-gradient">
      {/* Navigation */}
      <nav className="border-b-2 border-gray-600 bg-slate-800/80 backdrop-blur-sm shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-2xl font-serif font-bold text-warm-dark">Workbench</h1>
          <div className="flex gap-4">
            <Link href="/" className="btn btn-secondary">
              Home
            </Link>
            <Link href="/explore" className="btn btn-secondary">
              Explore
            </Link>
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
            <h1 className="text-4xl font-serif font-bold text-warm-dark">{project.title}</h1>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              project.status === 'SHIPPED' ? 'bg-amber-800 text-amber-100 border-2 border-amber-700' :
              project.status === 'ACCEPTED' ? 'bg-green-800 text-green-100 border-2 border-green-700' :
              project.status === 'REJECTED' ? 'bg-red-800 text-red-100 border-2 border-red-700' :
              project.status === 'SUBMITTED' ? 'bg-blue-800 text-blue-100 border-2 border-blue-700' :
              'bg-slate-700 text-white border-2 border-gray-600'
            }`}>
              {project.status || 'DRAFT'}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 mb-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Description</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{project.description || 'No description provided'}</p>
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Files</h2>
            <div className="text-gray-600 text-center py-8">
              <p>No files uploaded yet</p>
              <button className="text-blue-600 font-medium hover:underline mt-2">Upload files</button>
            </div>
          </div>

          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Journal Entries</h2>
              <button
                onClick={() => setShowJournalForm(!showJournalForm)}
                className="btn btn-primary text-sm px-4 py-2"
              >
                {showJournalForm ? 'Cancel' : 'Add Entry'}
              </button>
            </div>

            {/* Journal Entry Form */}
            {showJournalForm && (
              <form onSubmit={handleJournalSubmit} className="mb-6 p-6 bg-slate-700 rounded-xl border-2 border-gray-600 shadow-sm">
                <div className="mb-4">
                  <label className="block text-gray-800 text-sm font-medium mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm"
                    placeholder="What did you work on?"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-800 text-sm font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    value={newEntry.content}
                    onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm resize-none h-32"
                    placeholder="Describe what you accomplished..."
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-800 text-sm font-medium mb-2">
                    Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-gray-800 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                    required
                  />
                  {imagePreview && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-600 mb-2">Preview</p>
                      <img src={imagePreview} alt="Journal preview" className="w-full rounded-xl border-2 border-gray-600 object-cover max-h-96 shadow-sm" />
                    </div>
                  )}
                </div>
                <div className="mb-4">
                  <label className="block text-gray-800 text-sm font-medium mb-2">
                    Hours Spent (earn bundles!)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={newEntry.hoursSpent}
                    onChange={(e) => setNewEntry({ ...newEntry, hoursSpent: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm"
                    placeholder="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">1 hour = 1 bundle (bundles can be exchanged for coins)</p>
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
              <div className="text-gray-600 text-center py-8">Loading entries...</div>
            ) : journalEntries.length === 0 ? (
              <div className="text-gray-600 text-center py-8">
                <p>No journal entries yet</p>
                <p className="text-sm mt-2">Track your progress by adding journal entries</p>
              </div>
            ) : (
              <div className="space-y-4">
                {journalEntries.map((entry) => (
                  <div key={entry.id} className="border-2 border-gray-600 rounded-xl p-6 hover:bg-slate-700/30 transition-all shadow-sm hover:shadow-md">
                    {entry.imageUrl && (
                      <img
                        src={entry.imageUrl}
                        alt={entry.title}
                        className="w-full rounded-xl border-2 border-gray-600 mb-4 object-cover max-h-96 shadow-sm"
                      />
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-gray-800">{entry.title}</h3>
                      <span className="text-sm text-gray-600">
                        {entry.hoursSpent > 0 && `${entry.hoursSpent}h`}
                      </span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap mb-3">{entry.content}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      {entry.user.avatar && (
                        <img
                          src={entry.user.avatar}
                          alt={entry.user.name}
                          className="w-6 h-6 rounded-full mr-2 border border-gray-600"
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

          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Reviews</h2>
            {project.status === 'SHIPPED' ? (
              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-xl p-4 border-2 border-gray-600">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</span>
                    <span className="font-bold text-white">Excellent Work!</span>
                  </div>
                  <p className="text-gray-300 text-sm">Your project shows great attention to detail and innovative design. The judges loved your approach to the problem!</p>
                  <div className="mt-2 text-xs text-gray-400">Reviewed by CAD Expert • 2 days ago</div>
                </div>
                <div className="bg-slate-700/50 rounded-xl p-4 border-2 border-gray-600">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-yellow-500 text-lg">⭐⭐⭐⭐</span>
                    <span className="font-bold text-white">Well Executed</span>
                  </div>
                  <p className="text-gray-300 text-sm">Solid craftsmanship and good use of materials. Consider adding more documentation for future iterations.</p>
                  <div className="mt-2 text-xs text-gray-500">Reviewed by Design Judge • 1 day ago</div>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-8">
                <p>Ship your project to get reviews from judges!</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          {project.status !== 'SHIPPED' && (
            <button className="btn btn-accent px-6 py-3">
              🚀 Ship Project
            </button>
          )}
          <button className="btn btn-primary px-6 py-3">
            Edit Project
          </button>
          <button className="btn btn-secondary px-6 py-3">
            Delete Project
          </button>
        </div>
      </div>
    </div>
  )
}
