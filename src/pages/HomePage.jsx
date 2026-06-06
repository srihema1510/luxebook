import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Star, ChevronRight } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import MembershipSection from '../components/MembershipSection'
import { services, testimonials, memberships } from '../data'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="pb-24 md:pb-0">
      {/* Hero */}
      <HeroSection />

      {/* Featured Services */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Curated Treatments</span>
              <h2 className="font-serif text-4xl md:text-5xl text-white">Featured Services</h2>
            </div>
            <button
              onClick={() => navigate('/services')}
              className="hidden sm:flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-sm font-medium"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 3).map(s => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 border border-amber-400/30 text-amber-400 px-6 py-3 rounded-xl hover:bg-amber-400/10 transition-all text-sm font-medium"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Brand values strip */}
      <section className="border-y border-white/5 bg-[#0d0d16] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Master Artisans',     sub: 'Globally trained experts' },
              { label: 'Premium Products',    sub: 'Gold-infused formulas' },
              { label: 'Private Suites',      sub: 'Exclusive environments' },
              { label: 'White Glove Service', sub: 'Unmatched hospitality' },
            ].map(item => (
              <div key={item.label} className="text-center">
                <div className="w-10 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-300 mx-auto mb-3 rounded-full" />
                <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
                <div className="text-white/35 text-xs">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Client Stories</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-white/35 text-sm">4.9 out of 5 from 3,200+ reviews</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
        </div>
      </section>

      {/* Membership */}
      <MembershipSection memberships={memberships} />

      {/* CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1408] via-[#1a1a10] to-[#0a0a0f] border border-amber-400/20 p-10 md:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-purple-500/5 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
            <Sparkles className="w-10 h-10 text-amber-400/60 mx-auto mb-5" />
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Ready to be Transformed?</h2>
            <p className="text-white/45 max-w-xl mx-auto mb-8">Book your first luxury treatment today and discover why discerning clients choose LuxeBook.</p>
            <button
              onClick={() => navigate('/booking')}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold px-8 py-4 rounded-2xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-2xl shadow-amber-500/25 hover:scale-105 active:scale-95"
            >
              Book Your Experience
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
