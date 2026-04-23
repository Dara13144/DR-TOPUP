'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import toast, { Toaster } from 'react-hot-toast'

interface Game {
  id: number
  name: string
  slug: string
  category: string
  image_url: string
}

export default function HomePage() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      const { data, error } = await supabase
        .from('games')
        .select('*')
        .eq('is_active', true)
        .order('sort_order')

      if (error) throw error
      if (data) setGames(data)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to load games')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading KIRASTORE...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Toaster position="top-center" />
      
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
            KIRASTORE
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional Gaming Top-up Platform<br />
            Instant Diamond Delivery 24/7 Support
          </p>
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Popular Games</h2>
        
        {games.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No games available. Please run the SQL script in Supabase.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <div
                key={game.id}
                className="bg-gray-900/50 border border-yellow-500/20 rounded-2xl p-4 text-center hover:border-yellow-500 transition-all cursor-pointer"
              >
                <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                  <span className="text-4xl">🎮</span>
                </div>
                <h3 className="font-bold text-white">{game.name}</h3>
                <p className="text-xs text-gray-500">{game.category}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
