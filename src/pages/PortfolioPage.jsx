import { useState } from 'react'
import { Plus, Upload, Edit2, Trash2, Search, Grid, List, Eye } from 'lucide-react'
import { portfolioImages } from '../data'
import clsx from 'clsx'

const allCategories = ['All', 'Hair', 'Skincare', 'Nails', 'Makeup', 'Spa', 'Lashes']

export default function PortfolioPage() {
  const [cat,    setCat]    = useState('All')
  const [view,   setView]   = useState('grid')
  const [query,  setQuery]  = useState('')
  const [hovered, setHovered] = useState(null)

  const filtered = portfolioImages
    .filter(p => cat === 'All' || p.category === cat)
    .filter(p => p.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* Header */}
      <div className="relative bg-[#0d0d16] border-b border-white/5 pt-8 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Our Work</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-2">Portfolio Gallery</h1>
          <p className="text-white/40">A curated showcase of our master artisans' finest work</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search portfolio..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-amber-400/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('grid')}
              className={clsx('w-10 h-10 flex items-center justify-center rounded-xl border transition-all', view === 'grid' ? 'bg-amber-400/15 border-amber-400/30 text-amber-400' : 'border-white/10 text-white/40 hover:text-white')}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={clsx('w-10 h-10 flex items-center justify-center rounded-xl border transition-all', view === 'list' ? 'bg-amber-400/15 border-amber-400/30 text-amber-400' : 'border-white/10 text-white/40 hover:text-white')}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {allCategories.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={clsx(
                'shrink-0 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                cat === c
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-amber-400/30'
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid view */}
        {view === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(item => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={clsx(
                  'absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300',
                  hovered === item.id ? 'opacity-100' : 'opacity-60'
                )} />
                <div className="absolute bottom-0 left-0 right-0 p-5 transform transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-amber-400 text-xs font-medium mb-1">{item.category}</div>
                      <div className="text-white font-semibold">{item.title}</div>
                      <div className="text-white/50 text-xs mt-0.5">by {item.artist}</div>
                    </div>
                    <div className={clsx(
                      'w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300',
                      hovered === item.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    )}>
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List view */}
        {view === 'list' && (
          <div className="space-y-3">
            {filtered.map(item => (
              <div key={item.id} className="flex items-center gap-5 bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-4 hover:border-amber-400/20 transition-all group">
                <img src={item.image} alt={item.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium truncate">{item.title}</div>
                  <div className="text-white/40 text-sm">by {item.artist}</div>
                </div>
                <span className="shrink-0 text-xs px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🎨</div>
            <div className="text-white text-xl font-semibold mb-2">No results found</div>
            <div className="text-white/35 text-sm">Try a different category or search term</div>
          </div>
        )}
      </div>
    </div>
  )
}
