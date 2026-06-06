import { Link, useLocation } from 'react-router-dom'
import { Home, Scissors, Calendar, Image, Info } from 'lucide-react'
import clsx from 'clsx'

const tabs = [
  { label: 'Home',     path: '/home',      Icon: Home },
  { label: 'Services', path: '/services',  Icon: Scissors },
  { label: 'Book',     path: '/booking',   Icon: Calendar },
  { label: 'Gallery',  path: '/portfolio', Icon: Image },
  { label: 'About',    path: '/about',     Icon: Info },
]

export default function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#12121a]/98 backdrop-blur-xl border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ label, path, Icon }) => {
          const active = pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={clsx(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200',
                active ? 'text-amber-400' : 'text-white/40 hover:text-white/70'
              )}
            >
              <div className={clsx(
                'w-10 h-10 flex items-center justify-center rounded-xl transition-all',
                active ? 'bg-amber-400/15' : ''
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-medium tracking-wide">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
