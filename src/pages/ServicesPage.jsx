import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import { services, categories } from '../data'
import clsx from 'clsx'

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query,          setQuery]          = useState('')
  const [sort,           setSort]           = useState('default')

  const filtered = services
    .filter(s => activeCategory === 'All' || s.category === activeCategory)
    .filter(s => s.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating')     return b.rating - a.rating
      return 0
    })

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* Header */}
      <div className="relative bg-[#0d0d16] border-b border-white/5 pt-8 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Our Offerings</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-2">Explore Services</h1>
          <p className="text-white/40">Discover our full range of world-class luxury treatments</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search services..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-amber-400/50 transition-all"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none bg-white/5 border border-white/10 rounded-xl pl-10 pr-8 py-3 text-white/70 focus:outline-none focus:border-amber-400/50 transition-all cursor-pointer"
            >
              <option value="default">Sort by</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                'shrink-0 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                activeCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-amber-400/30'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-white/35 text-sm mb-6">
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} found
          {activeCategory !== 'All' && <span className="text-amber-400"> in {activeCategory}</span>}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">✨</div>
            <h3 className="text-white text-xl font-semibold mb-2">No services found</h3>
            <p className="text-white/35 text-sm">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  )
}
