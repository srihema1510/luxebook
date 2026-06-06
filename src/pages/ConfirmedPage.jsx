import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle, Calendar, Clock, User, Download, Share2, Home, ArrowRight } from 'lucide-react'

export default function ConfirmedPage() {
  const { state }  = useLocation()
  const navigate   = useNavigate()
  const { service, date, time, artist, total } = state || {}

  const confirmationId = `LXB-${Math.random().toString(36).substr(2,8).toUpperCase()}`

  useEffect(() => {
    // Confetti effect using CSS animation
    const el = document.createElement('div')
    el.id = 'confetti-container'
    el.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden'
    document.body.appendChild(el)

    const colors = ['#c9a84c','#e8c96b','#f0d890','#ffffff','#a78bfa']
    for (let i = 0; i < 80; i++) {
      const particle = document.createElement('div')
      const color = colors[Math.floor(Math.random() * colors.length)]
      particle.style.cssText = `
        position:absolute;
        width:${4 + Math.random() * 6}px;
        height:${4 + Math.random() * 6}px;
        background:${color};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        left:${Math.random() * 100}%;
        top:-10px;
        animation: confettiFall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s forwards;
        opacity:0.8;
      `
      el.appendChild(particle)
    }

    const style = document.createElement('style')
    style.textContent = `
      @keyframes confettiFall {
        0%   { transform: translateY(0) rotate(0deg); opacity: 0.8; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
    `
    document.head.appendChild(style)

    const cleanup = setTimeout(() => {
      el.remove()
      style.remove()
    }, 5000)

    return () => {
      clearTimeout(cleanup)
      el.remove()
      style.remove()
    }
  }, [])

  return (
    <div className="min-h-screen pb-24 md:pb-8 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Success icon */}
        <div className="text-center mb-8">
          <div className="relative inline-flex">
            <div className="w-24 h-24 rounded-full bg-emerald-400/10 border-2 border-emerald-400/40 flex items-center justify-center animate-scale-in">
              <CheckCircle className="w-12 h-12 text-emerald-400" />
            </div>
            <div className="absolute inset-0 rounded-full bg-emerald-400/5 animate-ping" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-white mt-6 mb-2">Booking Confirmed!</h1>
          <p className="text-white/40">Your luxury experience has been reserved</p>
          <div className="mt-3 inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5">
            <span className="text-amber-400 text-sm font-mono font-semibold">{confirmationId}</span>
          </div>
        </div>

        {/* Booking card */}
        <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-3xl overflow-hidden mb-6">
          {service?.image && (
            <div className="relative h-40">
              <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a28] via-[#1a1a28]/30 to-transparent" />
              <div className="absolute bottom-4 left-5">
                <div className="text-white font-semibold text-lg">{service.name}</div>
              </div>
            </div>
          )}
          <div className="p-6 grid grid-cols-2 gap-4">
            {[
              { icon: Calendar,    label: 'Date',   val: date   || 'June 15, 2024' },
              { icon: Clock,       label: 'Time',   val: time   || '2:00 PM' },
              { icon: User,        label: 'Artist', val: artist || 'Elena Vasquez' },
              { icon: CheckCircle, label: 'Total',  val: `$${total || 350}` },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">{label}</div>
                  <div className="text-white text-sm font-medium">{val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-6 mb-6 p-4 bg-amber-400/5 border border-amber-400/15 rounded-2xl">
            <p className="text-amber-400/80 text-xs leading-relaxed">
              ✨ A confirmation email has been sent. Please arrive 10 minutes early. Cancellations accepted up to 24 hours prior.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white/60 text-sm hover:bg-white/5 transition-all">
            <Download className="w-4 h-4" /> Add to Calendar
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white/60 text-sm hover:bg-white/5 transition-all">
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>

        <button
          onClick={() => navigate('/home')}
          className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold py-4 rounded-2xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Home className="w-5 h-5" />
          Return Home
        </button>

        <div className="mt-4 text-center">
          <button onClick={() => navigate('/services')} className="text-amber-400 text-sm hover:text-amber-300 transition-colors inline-flex items-center gap-1">
            Book another service <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
