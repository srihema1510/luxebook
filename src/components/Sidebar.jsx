import { useNavigate, useLocation } from 'react-router-dom'
import { Crown, Home, Scissors, Calendar, Image, Info, BarChart2, Settings, LogOut, X } from 'lucide-react'
import clsx from 'clsx'

const links = [
  { label: 'Home',      path: '/home',      icon: Home },
  { label: 'Services',  path: '/services',  icon: Scissors },
  { label: 'Booking',   path: '/booking',   icon: Calendar },
  { label: 'Portfolio', path: '/portfolio', icon: Image },
  { label: 'About',     path: '/about',     icon: Info },
  { label: 'Admin',     path: '/admin',     icon: BarChart2 },
]

export default function Sidebar({ open, onClose }) {
  const { pathname } = useLocation()
  const navigate     = useNavigate()

  const go = (path) => { navigate(path); onClose?.() }

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <aside className={clsx(
        'fixed top-0 left-0 h-full z-50 w-72 bg-[#12121a] border-r border-white/5 flex flex-col transition-transform duration-300',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-300 flex items-center justify-center">
              <Crown className="w-4 h-4 text-black" />
            </div>
            <span className="font-serif text-lg font-semibold">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">Luxe</span>
              <span className="text-white">Book</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User card */}
        <div className="px-4 py-4 border-b border-white/5">
          <div className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl p-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/40 to-yellow-400/20 flex items-center justify-center text-amber-400 font-bold text-sm">
              A
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">Aria Luxe</div>
              <div className="text-amber-400 text-xs">Gold Member</div>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {links.map(({ label, path, icon: Icon }) => {
            const active = pathname === path
            return (
              <button
                key={path}
                onClick={() => go(path)}
                className={clsx(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left',
                  active
                    ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {active && <div className="ml-auto w-1.5 h-1.5 bg-amber-400 rounded-full" />}
              </button>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-white/5 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <Settings className="w-4 h-4" /> Settings
          </button>
          <button
            onClick={() => go('/login')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
