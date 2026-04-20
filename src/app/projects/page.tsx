'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects')
        if (res.ok) {
          const data = await res.json()
          setProjects(data)
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-light">Loading projects...</div>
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
            <Link href="/dashboard" className="btn btn-secondary">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-light">My Projects</h2>
          <Link href="/projects/new" className="btn btn-primary">
            Create New Project
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 text-center">
            <p className="text-gray-400 mb-4">No projects yet</p>
            <Link href="/projects/new" className="btn btn-primary">
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:border-primary transition"
              >
                <h3 className="text-xl font-bold text-light mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-3 py-1 rounded ${
                    project.status === 'ACCEPTED' ? 'bg-green-900 text-green-200' :
                    project.status === 'REJECTED' ? 'bg-red-900 text-red-200' :
                    project.status === 'SUBMITTED' ? 'bg-blue-900 text-blue-200' :
                    'bg-gray-700 text-gray-300'
                  }`}>
                    {project.status || 'DRAFT'}
                  </span>
                  <span className="text-primary text-sm">View →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
