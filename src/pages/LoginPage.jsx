import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown, Eye, EyeOff, Mail, Lock, Sparkles, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const navigate = useNavigate()
  const [tab,       setTab]       = useState('login')
  const [showPass,  setShowPass]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [form,      setForm]      = useState({ email: '', password: '', name: '' })

  const handle = async e => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    toast.success(tab === 'login' ? 'Welcome back! ✨' : 'Account created! ✨')
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Left panel — hero image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80"
          alt="Luxury salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/80 via-[#0a0a0f]/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <blockquote className="text-white/80 text-2xl font-serif italic leading-relaxed max-w-sm">
            "Where luxury is not just a service — it's an experience that transforms."
          </blockquote>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-8 h-0.5 bg-amber-400" />
            <span className="text-amber-400 text-sm">LuxeBook Philosophy</span>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12 relative">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-300 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Crown className="w-6 h-6 text-black" />
            </div>
            <span className="font-serif text-2xl font-semibold">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">Luxe</span>
              <span className="text-white">Book</span>
            </span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">
            {tab === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-white/40 mb-8">
            {tab === 'login' ? 'Sign in to your luxury account' : 'Join the LuxeBook experience'}
          </p>

          {/* Tabs */}
          <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 mb-8">
            {['login', 'register'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize
                  ${tab === t ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg' : 'text-white/50 hover:text-white'}`}
              >
                {t === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handle} className="space-y-4">
            {tab === 'register' && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-amber-400/50 transition-all pl-11"
                  required
                />
                <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              </div>
            )}

            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-amber-400/50 transition-all pl-11"
                required
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
            </div>

            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Password"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-amber-400/50 transition-all pl-11 pr-11"
                required
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {tab === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-amber-400 text-sm hover:text-amber-300 transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold py-4 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:scale-100 mt-6"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  {tab === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/30 text-sm">
              {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setTab(tab === 'login' ? 'register' : 'login')}
                className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
              >
                {tab === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Social login */}
          <div className="mt-6">
            <div className="relative flex items-center gap-4 mb-4">
              <div className="flex-1 h-px bg-white/8" />
              <span className="text-white/25 text-xs">or continue with</span>
              <div className="flex-1 h-px bg-white/8" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Google', 'Apple'].map(provider => (
                <button
                  key={provider}
                  type="button"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white/60 text-sm hover:bg-white/5 hover:text-white hover:border-white/20 transition-all"
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
