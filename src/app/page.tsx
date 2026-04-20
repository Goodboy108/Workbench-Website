'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          setUser(data)
          setIsLoggedIn(true)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      }
    }
    checkAuth()
  }, [])

  const handleHackClubLogin = async () => {
    // Redirect to Hack Club OAuth
    window.location.href = '/api/auth/hackclub'
  }

  const handleContinueAsGuest = () => {
    window.location.href = '/dashboard'
  }

  return (
    <main className="min-h-screen bg-primary-gradient">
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
            {isLoggedIn ? (
              <>
                <span className="text-gray-700 font-medium">{user?.name}</span>
                <Link href="/dashboard" className="btn btn-primary">
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <button onClick={handleHackClubLogin} className="btn btn-primary">
                  Sign in with Hack Club
                </button>
                <button onClick={handleContinueAsGuest} className="btn btn-secondary">
                  Continue as Guest
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="container py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-6xl font-bold mb-6 text-white">Build. Ship. Win Prizes.</h2>
          <p className="text-xl text-gray-300 mb-8 font-medium">
            Design your CAD project, journal your progress, and compete for amazing prizes like 3D printers!
          </p>
          {!isLoggedIn && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={handleHackClubLogin} className="btn btn-primary text-lg px-8 py-3">
                Get Started
              </button>
              <button onClick={handleContinueAsGuest} className="btn btn-secondary text-lg px-8 py-3">
                Continue as Guest
              </button>
            </div>
          )}
        </div>

        {isLoggedIn && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-card-gradient p-8 rounded-2xl border-2 border-gray-600 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <h3 className="text-3xl font-bold mb-4 text-blue-600">🎨 Ship Your Design</h3>
              <p className="text-gray-700 text-lg">Upload your CAD models, screenshots, and the story behind your creation.</p>
            </div>
            <div className="bg-card-gradient p-8 rounded-2xl border-2 border-gray-600 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <h3 className="text-3xl font-bold mb-4 text-blue-600">📊 Track Progress</h3>
              <p className="text-gray-700 text-lg">Log your hours and document your journey from idea to finished product.</p>
            </div>
            <div className="bg-card-gradient p-8 rounded-2xl border-2 border-gray-600 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <h3 className="text-3xl font-bold mb-4 text-brown-600">🏆 Win Prizes</h3>
              <p className="text-gray-700 text-lg">Get rated by judges and compete for 3D printers and other amazing rewards!</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
