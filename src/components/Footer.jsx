import { Link } from 'react-router-dom'
import { Crown, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#07070d] border-t border-white/5 pt-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/home" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-300 flex items-center justify-center">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <span className="font-serif text-xl font-semibold">
                <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">Luxe</span>
                <span className="text-white">Book</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              World-class luxury salon and spa experiences. Where beauty meets artistry and opulence.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/30 flex items-center justify-center text-white/40 hover:text-amber-400 transition-all">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Services</h4>
            <ul className="space-y-3">
              {['Royal Hair Treatment', 'Diamond Facial', 'Obsidian Body Ritual', 'Crystal Nail Couture', 'Silk Lash Extension', 'Gold Leaf Makeup'].map(s => (
                <li key={s}>
                  <Link to="/services" className="text-white/40 hover:text-amber-400 text-sm transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us',   path: '/about' },
                { label: 'Portfolio',  path: '/portfolio' },
                { label: 'Careers',    path: '/about' },
                { label: 'Press',      path: '/about' },
                { label: 'Blog',       path: '/about' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.path} className="text-white/40 hover:text-amber-400 text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/40 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-amber-400/60 shrink-0" />
                <span>888 Fifth Avenue, Suite 1200<br />New York, NY 10065</span>
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <Phone className="w-4 h-4 text-amber-400/60 shrink-0" />
                <span>+1 (212) 555-0198</span>
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <Mail className="w-4 h-4 text-amber-400/60 shrink-0" />
                <span>concierge@luxebook.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">© 2024 LuxeBook. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <button key={item} className="text-white/25 hover:text-amber-400 text-sm transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
