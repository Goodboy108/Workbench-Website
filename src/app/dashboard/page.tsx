'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (!res.ok) {
          router.push('/')
          return
        }
        const userData = await res.json()
        setUser(userData)

        // Fetch user's projects
        const projectsRes = await fetch('/api/projects')
        if (projectsRes.ok) {
          const projectsData = await projectsRes.json()
          setProjects(projectsData)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        router.push('/')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-light">Loading...</div>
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
            <span className="text-light flex items-center">{user?.name}</span>
            <Link href="/logout" className="btn btn-secondary text-sm">
              Sign Out
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
              <h3 className="text-lg font-bold mb-4 text-light">Menu</h3>
              <nav className="space-y-2">
                <Link href="/dashboard" className="block px-4 py-2 rounded bg-primary text-white">
                  Dashboard
                </Link>
                <Link href="/projects/new" className="block px-4 py-2 rounded text-light hover:bg-gray-700">
                  New Project
                </Link>
                <Link href="/projects" className="block px-4 py-2 rounded text-light hover:bg-gray-700">
                  My Projects
                </Link>
                <Link href="/reviews" className="block px-4 py-2 rounded text-light hover:bg-gray-700">
                  Reviews
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-primary mb-2">{projects.length}</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-primary mb-2">
                  {projects.filter(p => p.status === 'SUBMITTED').length}
                </div>
                <div className="text-gray-400">Submitted</div>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-primary mb-2">
                  {projects.filter(p => p.status === 'ACCEPTED').length}
                </div>
                <div className="text-gray-400">Accepted</div>
              </div>
            </div>

            {/* Recent Projects */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
              <h3 className="text-xl font-bold mb-4 text-light">Recent Projects</h3>
              {projects.length === 0 ? (
                <div className="text-gray-400 py-8 text-center">
                  <p>No projects yet. <Link href="/projects/new" className="text-primary underline">Create one now!</Link></p>
                </div>
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border border-gray-700 rounded p-4 hover:border-primary transition">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-light font-semibold">{project.title}</h4>
                          <p className="text-gray-400 text-sm">{project.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${
                          project.status === 'ACCEPTED' ? 'bg-green-900 text-green-200' :
                          project.status === 'REJECTED' ? 'bg-red-900 text-red-200' :
                          project.status === 'SUBMITTED' ? 'bg-blue-900 text-blue-200' :
                          'bg-gray-700 text-gray-300'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <Link href={`/projects/${project.id}`} className="text-primary text-sm mt-2 inline-block hover:underline">
                        View Details →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
