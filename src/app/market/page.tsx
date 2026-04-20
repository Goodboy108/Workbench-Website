'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface MarketItem {
  id: string
  name: string
  description: string
  price: number
  currency: 'bundles' | 'coins'
  category: 'tools' | 'materials' | 'prizes' | 'boosts'
  image: string
  available: boolean
}

export default function MarketPage() {
  const [userCurrency, setUserCurrency] = useState({ bundles: 0, coins: 0 })
  const [loading, setLoading] = useState(true)

  const marketItems: MarketItem[] = [
    {
      id: '1',
      name: '3D Printer Access',
      description: 'Get 2 hours of access to our high-end 3D printer',
      price: 5,
      currency: 'bundles',
      category: 'tools',
      image: '🖨️',
      available: true
    },
    {
      id: '2',
      name: 'Premium Filament Pack',
      description: 'High-quality PLA filament in various colors',
      price: 20,
      currency: 'coins',
      category: 'materials',
      image: '🧵',
      available: true
    },
    {
      id: '3',
      name: 'CAD Software License',
      description: '1-month access to professional CAD software',
      price: 15,
      currency: 'bundles',
      category: 'tools',
      image: '💻',
      available: true
    },
    {
      id: '4',
      name: 'Expert Review',
      description: 'Get your project reviewed by a CAD expert',
      price: 8,
      currency: 'bundles',
      category: 'boosts',
      image: '👨‍🏫',
      available: true
    },
    {
      id: '5',
      name: 'Workshop Entry',
      description: 'Free entry to our monthly maker workshop',
      price: 30,
      currency: 'coins',
      category: 'prizes',
      image: '🏭',
      available: true
    },
    {
      id: '6',
      name: 'Design Templates',
      description: 'Collection of professional CAD templates',
      price: 12,
      currency: 'bundles',
      category: 'tools',
      image: '📐',
      available: true
    }
  ]

  useEffect(() => {
    // Simulate loading user currency
    const loadCurrency = async () => {
      try {
        // In a real app, this would fetch from an API
        setUserCurrency({ bundles: 0, coins: 0 })
      } catch (error) {
        console.error('Failed to load currency:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCurrency()
  }, [])

  const handlePurchase = async (item: MarketItem) => {
    if (item.currency === 'bundles' && userCurrency.bundles < item.price) {
      alert('Not enough bundles!')
      return
    }
    if (item.currency === 'coins' && userCurrency.coins < item.price) {
      alert('Not enough coins!')
      return
    }

    // In a real app, this would make an API call
    alert(`Purchased ${item.name} for ${item.price} ${item.currency}!`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-gray-800">Loading market...</div>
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

      {/* Currency Display */}
      <div className="bg-slate-700/80 border-b-2 border-gray-600 py-4">
        <div className="container flex justify-center gap-8">
          <div className="flex items-center gap-2 bg-slate-600 px-4 py-2 rounded-full border-2 border-gray-500">
            <span className="text-2xl">📦</span>
            <span className="font-bold text-white">{userCurrency.bundles} Bundles</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-600 px-4 py-2 rounded-full border-2 border-gray-500">
            <span className="text-2xl">🪙</span>
            <span className="font-bold text-white">{userCurrency.coins} Coins</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Market</h2>
          <p className="text-gray-600 text-lg">Spend your hard-earned bundles and coins on tools, materials, and prizes!</p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketItems.map((item) => (
            <div
              key={item.id}
              className="bg-card-gradient rounded-2xl border-2 border-gray-600 p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">{item.image}</div>
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
              </div>

              <p className="text-gray-600 text-sm mb-4 text-center">{item.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`text-2xl ${item.currency === 'bundles' ? 'text-blue-600' : 'text-brown-600'}`}>
                    {item.currency === 'bundles' ? '📦' : '🪙'}
                  </span>
                  <span className={`font-bold text-lg ${item.currency === 'bundles' ? 'text-blue-600' : 'text-brown-600'}`}>
                    {item.price} {item.currency}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  item.category === 'tools' ? 'bg-blue-800 text-blue-100' :
                  item.category === 'materials' ? 'bg-green-800 text-green-100' :
                  item.category === 'prizes' ? 'bg-purple-800 text-purple-100' :
                  'bg-orange-800 text-orange-100'
                }`}>
                  {item.category}
                </span>
              </div>

              <button
                onClick={() => handlePurchase(item)}
                disabled={!item.available || (item.currency === 'bundles' && userCurrency.bundles < item.price) || (item.currency === 'coins' && userCurrency.coins < item.price)}
                className={`w-full btn ${
                  item.available && ((item.currency === 'bundles' && userCurrency.bundles >= item.price) || (item.currency === 'coins' && userCurrency.coins >= item.price))
                    ? 'btn-primary'
                    : 'btn-secondary opacity-50 cursor-not-allowed'
                }`}
              >
                {item.available ? 'Purchase' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>

        {/* How to Earn Currency */}
        <div className="mt-12 bg-card-gradient rounded-2xl border-2 border-gray-600 p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">How to Earn Currency</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📦</div>
              <h4 className="text-xl font-bold text-blue-600 mb-2">Bundles</h4>
              <p className="text-gray-600">Earn 1 bundle for every hour you work on your projects. Log your time in journal entries to accumulate bundles!</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🪙</div>
              <h4 className="text-xl font-bold text-brown-600 mb-2">Coins</h4>
              <p className="text-gray-600">Exchange your bundles for coins (1 bundle = 10 coins) or earn them through competitions and special events.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
