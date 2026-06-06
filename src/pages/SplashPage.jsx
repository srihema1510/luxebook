import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown, Sparkles } from 'lucide-react'

export default function SplashPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/login'), 3500)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="fixed inset-0 bg-[#0a0a0f] flex flex-col items-center justify-center overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-amber-500/8 rounded-full blur-[120px] animate-pulse" />
      </div>
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-amber-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      {/* Particle dots */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-amber-400/20 rounded-full animate-pulse"
          style={{
            left:              `${Math.random() * 100}%`,
            top:               `${Math.random() * 100}%`,
            animationDelay:    `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Logo mark */}
      <div className="relative z-10 flex flex-col items-center animate-fade-in">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-500 to-yellow-300 flex items-center justify-center shadow-2xl shadow-amber-500/40 animate-glow-pulse">
            <Crown className="w-12 h-12 text-black" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </div>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-wider mb-3">
          <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-200 bg-clip-text text-transparent">Luxe</span>
          <span className="text-white">Book</span>
        </h1>

        <p className="text-white/40 text-sm tracking-[0.3em] uppercase font-light">
          Premium Booking Platform
        </p>

        {/* Loading bar */}
        <div className="mt-12 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full"
            style={{ animation: 'loadBar 3s ease-in-out forwards' }}
          />
        </div>
      </div>

      <style>{`
        @keyframes loadBar {
          0%   { width: 0% }
          100% { width: 100% }
        }
      `}</style>
    </div>
  )
}
