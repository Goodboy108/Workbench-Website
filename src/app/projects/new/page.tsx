'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewProject() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to create project')
      }

      const project = await res.json()
      router.push(`/projects/${project.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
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
            <Link href="/dashboard" className="btn btn-secondary">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8 max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-white">Create New Project</h2>

        <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-800 rounded-xl border-2 border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm"
                placeholder="e.g., CAD Robot Arm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Project Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="w-full px-4 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm resize-none"
                placeholder="Describe your project, goals, and materials used..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create Project'}
              </button>
              <Link href="/dashboard" className="btn btn-secondary px-8 py-3">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
