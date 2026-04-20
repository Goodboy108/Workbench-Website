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
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <nav className="border-b border-gray-700 bg-dark">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold text-primary">Workbench</h1>
          <div className="flex gap-4">
            <Link href="/dashboard" className="btn btn-secondary">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-light">Create New Project</h2>

        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-900 text-red-200 rounded border border-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-light mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-light placeholder-gray-400 focus:outline-none focus:border-primary"
                placeholder="e.g., CAD Robot Arm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-light mb-2">
                Project Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-light placeholder-gray-400 focus:outline-none focus:border-primary"
                placeholder="Describe your project, goals, and materials used..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary px-8 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create Project'}
              </button>
              <Link href="/dashboard" className="btn btn-secondary px-8 py-2">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
