'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  description: string | null
  status: string
  createdAt: string
  user: {
    name: string
    avatar: string | null
  }
}

export default function ExplorePage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/explore/projects')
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

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true
    return project.status.toLowerCase() === filter
  })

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
            <Link href="/journals" className="btn btn-secondary">
              Journals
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
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-white">Explore Projects</h2>
          <div className="flex gap-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-6 py-3 bg-slate-700 border-2 border-gray-600 rounded-xl text-white font-medium focus:outline-none focus:border-blue-400 shadow-md"
            >
              <option value="all">All Projects</option>
              <option value="shipped">Shipped</option>
              <option value="submitted">Submitted</option>
              <option value="draft">Drafts</option>
            </select>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-8 text-center shadow-lg">
            <p className="text-gray-600 mb-4 text-lg">No projects found</p>
            <Link href="/projects/new" className="btn btn-primary">
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 hover:border-blue-300 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  {project.user.avatar && (
                    <img
                      src={project.user.avatar}
                      alt={project.user.name}
                      className="w-10 h-10 rounded-full mr-3 border-2 border-gray-600"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-600">by {project.user.name}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description || 'No description provided'}
                </p>

                <div className="flex items-center justify-between">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    project.status === 'SHIPPED' ? 'bg-amber-800 text-amber-100 border-2 border-amber-700' :
                    project.status === 'ACCEPTED' ? 'bg-green-800 text-green-100 border-2 border-green-700' :
                    project.status === 'REJECTED' ? 'bg-red-800 text-red-100 border-2 border-red-700' :
                    project.status === 'SUBMITTED' ? 'bg-blue-800 text-blue-100 border-2 border-blue-700' :
                    'bg-gray-700 text-white border-2 border-gray-600'
                  }`}>
                    {project.status}
                  </span>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-blue-600 font-medium text-sm hover:underline"
                  >
                    View Details →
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
