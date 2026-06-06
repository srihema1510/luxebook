import { Clock, Calendar, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function BookingCard({ booking }) {
  const navigate = useNavigate()
  const { service, date, time, artist, status = 'upcoming' } = booking

  const statusColors = {
    upcoming:  'bg-amber-400/10 text-amber-400 border-amber-400/30',
    completed: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',
    cancelled: 'bg-red-400/10 text-red-400 border-red-400/30',
  }

  return (
    <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5 hover:border-amber-400/20 transition-all duration-300">
      <div className="flex items-start gap-4">
        <img src={service.image} alt={service.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-white font-semibold text-sm truncate">{service.name}</h3>
            <span className={`text-xs px-2.5 py-0.5 rounded-full border shrink-0 ${statusColors[status]}`}>
              {status}
            </span>
          </div>
          <p className="text-white/40 text-xs mb-3">with {artist}</p>
          <div className="flex items-center gap-4 text-white/40 text-xs">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{time}</span>
          </div>
        </div>
      </div>
      {status === 'upcoming' && (
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
          <button
            onClick={() => navigate('/checkout', { state: { booking } })}
            className="flex-1 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-xs font-semibold hover:from-amber-400 hover:to-yellow-300 transition-all"
          >
            Manage Booking
          </button>
          <button className="flex-1 py-2 rounded-xl border border-white/10 text-white/50 text-xs hover:text-white hover:border-white/20 transition-all">
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
