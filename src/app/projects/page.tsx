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
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-gray-800">Loading projects...</div>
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
            <Link href="/dashboard" className="btn btn-secondary">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-white">My Projects</h2>
          <Link href="/projects/new" className="btn btn-primary">
            Create New Project
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-8 text-center shadow-lg">
            <p className="text-gray-600 mb-4 text-lg">No projects yet</p>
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
                className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 hover:border-blue-300 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    project.status === 'SHIPPED' ? 'bg-amber-800 text-amber-100 border-2 border-amber-700' :
                    project.status === 'ACCEPTED' ? 'bg-green-800 text-green-100 border-2 border-green-700' :
                    project.status === 'REJECTED' ? 'bg-red-800 text-red-100 border-2 border-red-700' :
                    project.status === 'SUBMITTED' ? 'bg-blue-800 text-blue-100 border-2 border-blue-700' :
                    'bg-gray-700 text-white border-2 border-gray-600'
                  }`}>
                    {project.status || 'DRAFT'}
                  </span>
                  <span className="text-blue-600 font-medium text-sm">View →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
