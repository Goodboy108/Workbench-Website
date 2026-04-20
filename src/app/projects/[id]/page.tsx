'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function ProjectDetail() {
  const params = useParams()
  const projectId = params.id as string
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)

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

    if (projectId) {
      fetchProject()
    }
  }, [projectId])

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
            <h2 className="text-xl font-bold text-light mb-4">Journal Entries</h2>
            <div className="text-gray-400 text-center py-8">
              <p>No journal entries yet</p>
              <button className="text-primary hover:underline mt-2">Add entry</button>
            </div>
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
