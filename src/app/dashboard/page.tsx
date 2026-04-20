'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (!res.ok) {
          setUser({ name: 'Guest' })
        } else {
          const userData = await res.json()
          setUser(userData)
        }

        const projectsRes = await fetch('/api/projects')
        if (projectsRes.ok) {
          const projectsData = await projectsRes.json()
          setProjects(projectsData)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        setUser({ name: 'Guest' })
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-gray-800">Loading...</div>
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
            <Link href="/explore" className="btn btn-secondary">
              Explore
            </Link>
            <Link href="/journals" className="btn btn-secondary">
              Journals
            </Link>
            <Link href="/market" className="btn btn-secondary">
              Market
            </Link>
            <span className="text-gray-700 flex items-center font-medium">{user?.name || 'Guest'}</span>
            {user?.name !== 'Guest' && (
              <Link href="/logout" className="btn btn-secondary text-sm">
                Sign Out
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-white">Menu</h3>
              <nav className="space-y-3">
                <Link href="/dashboard" className="block px-4 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:shadow-lg transition-shadow">
                  Dashboard
                </Link>
                <Link href="/projects/new" className="block px-4 py-3 rounded-xl text-white hover:bg-slate-700 transition-colors font-medium">
                  New Project
                </Link>
                <Link href="/projects" className="block px-4 py-3 rounded-xl text-white hover:bg-slate-700 transition-colors font-medium">
                  My Projects
                </Link>
                <Link href="/market" className="block px-4 py-3 rounded-xl text-white hover:bg-slate-700 transition-colors font-medium">
                  Market
                </Link>
              </nav>
            </div>

            {/* Currency Display */}
            <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg mt-6">
              <h3 className="text-xl font-bold mb-4 text-white">Your Currency</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium">Bundles:</span>
                  <span className="text-blue-600 font-bold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium">Coins:</span>
                  <span className="text-brown-600 font-bold">0</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Earn bundles by logging hours (1h = 1 bundle). Exchange bundles for coins (1 bundle = 10 coins).</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-card-gradient p-6 rounded-2xl border-2 border-gray-600 shadow-lg">
                <div className="text-4xl font-bold text-blue-600 mb-2">{projects.length}</div>
                <div className="text-gray-300 font-medium">Projects</div>
              </div>
              <div className="bg-card-gradient p-6 rounded-2xl border-2 border-gray-600 shadow-lg">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {projects.filter(p => p.status === 'SUBMITTED').length}
                </div>
                <div className="text-gray-300 font-medium">Submitted</div>
              </div>
              <div className="bg-card-gradient p-6 rounded-2xl border-2 border-gray-600 shadow-lg">
                <div className="text-4xl font-bold text-brown-600 mb-2">
                  {projects.filter(p => p.status === 'SHIPPED').length}
                </div>
                <div className="text-gray-300 font-medium">Shipped</div>
              </div>
            </div>

            {/* Recent Projects */}
            <div className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-white">Recent Projects</h3>
              {projects.length === 0 ? (
                <div className="text-gray-500 py-8 text-center">
                  <p className="mb-4 text-lg">No projects yet. <Link href="/projects/new" className="text-blue-600 underline hover:text-blue-700 font-medium">Create one now!</Link></p>
                </div>
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border-2 border-gray-600 rounded-xl p-4 hover:border-blue-300 transition-colors bg-slate-700/30">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-white font-bold text-lg">{project.title}</h4>
                          <p className="text-gray-300 text-sm mt-1">{project.description}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          project.status === 'SHIPPED' ? 'bg-amber-800 text-amber-100 border-2 border-amber-700' :
                          project.status === 'ACCEPTED' ? 'bg-green-800 text-green-100 border-2 border-green-700' :
                          project.status === 'REJECTED' ? 'bg-red-800 text-red-100 border-2 border-red-700' :
                          project.status === 'SUBMITTED' ? 'bg-blue-800 text-blue-100 border-2 border-blue-700' :
                          'bg-gray-700 text-white border-2 border-gray-600'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <Link href={`/projects/${project.id}`} className="text-blue-600 text-sm mt-3 inline-block hover:underline font-medium">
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
