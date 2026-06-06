import { Star, Clock, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'

const badgeColors = {
  amber:  'bg-amber-400/15 text-amber-400 border-amber-400/30',
  purple: 'bg-purple-400/15 text-purple-300 border-purple-400/30',
  gold:   'bg-yellow-400/15 text-yellow-300 border-yellow-400/30',
  pink:   'bg-pink-400/15 text-pink-300 border-pink-400/30',
  teal:   'bg-teal-400/15 text-teal-300 border-teal-400/30',
}

export default function ServiceCard({ service }) {
  const navigate = useNavigate()
  const { name, category, description, price, duration, rating, reviews, image, badge, badgeColor } = service

  return (
    <div className="group relative bg-[#1a1a28] border border-[#2a2a42] rounded-2xl overflow-hidden hover:border-amber-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a28] via-transparent to-transparent" />
        {badge && (
          <span className={clsx('absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm', badgeColors[badgeColor] || badgeColors.amber)}>
            {badge}
          </span>
        )}
        <span className="absolute top-3 left-3 text-xs text-white/60 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-amber-300 transition-colors">{name}</h3>
        <p className="text-white/45 text-sm leading-relaxed mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-amber-400 text-sm font-medium">{rating}</span>
            <span className="text-white/30 text-xs">({reviews})</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/40 text-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration} min</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-white/30 text-xs">From</span>
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">
              ${price}
            </div>
          </div>
          <button
            onClick={() => navigate('/booking', { state: { service } })}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-sm font-semibold px-4 py-2.5 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20"
          >
            Book
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
