import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Crown, Bell, User } from 'lucide-react'
import clsx from 'clsx'

const navLinks = [
  { label: 'Home',      path: '/home' },
  { label: 'Services',  path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About',     path: '/about' },
  { label: 'Admin',     path: '/admin' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location              = useLocation()
  const navigate              = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className={clsx(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      scrolled
        ? 'bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-amber-400/10 shadow-2xl'
        : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-300 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-shadow">
              <Crown className="w-5 h-5 text-black" />
            </div>
            <span className="font-serif text-xl font-semibold tracking-wider">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">Luxe</span>
              <span className="text-white">Book</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  location.pathname === link.path
                    ? 'text-amber-400 bg-amber-400/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button className="hidden md:flex w-9 h-9 items-center justify-center rounded-xl text-white/50 hover:text-amber-400 hover:bg-white/5 transition-all">
              <Bell className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/booking')}
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-sm font-semibold px-4 py-2 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 active:scale-95"
            >
              Book Now
            </button>
            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={clsx(
        'md:hidden overflow-hidden transition-all duration-300 bg-[#12121a]/98 backdrop-blur-xl border-b border-white/5',
        open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      )}>
        <div className="px-4 pt-2 pb-6 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={clsx(
                'px-4 py-3 rounded-xl text-sm font-medium transition-all',
                location.pathname === link.path
                  ? 'text-amber-400 bg-amber-400/10'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              )}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => navigate('/booking')}
            className="mt-2 w-full bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold py-3 rounded-xl"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  )
}
