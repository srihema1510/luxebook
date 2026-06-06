import { Check, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'

export default function MembershipSection({ memberships }) {
  const navigate = useNavigate()
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Exclusive Access</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Membership Tiers</h2>
          <p className="text-white/40 max-w-xl mx-auto">Join our exclusive membership and unlock a world of privileges, priority booking, and curated luxury experiences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {memberships.map(tier => (
            <div
              key={tier.id}
              className={clsx(
                'relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2',
                tier.popular
                  ? 'border-2 border-amber-400/60 shadow-2xl shadow-amber-500/20'
                  : 'border border-[#2a2a42] hover:border-amber-400/30'
              )}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-300" />
              )}
              {tier.popular && (
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-amber-400/15 border border-amber-400/30 rounded-full px-3 py-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-amber-400 text-xs font-semibold">Most Popular</span>
                </div>
              )}

              <div className="bg-[#1a1a28] p-8">
                <div className={clsx('w-12 h-12 rounded-xl mb-5 bg-gradient-to-br', tier.color, 'flex items-center justify-center shadow-lg')} />
                <h3 className="text-white text-2xl font-bold mb-1">{tier.name}</h3>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">${tier.price}</span>
                  <span className="text-white/40 mb-1">/{tier.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                      <div className={clsx('w-5 h-5 rounded-full bg-gradient-to-br shrink-0 mt-0.5 flex items-center justify-center', tier.color)}>
                        <Check className="w-3 h-3 text-black" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate('/checkout', { state: { membership: tier } })}
                  className={clsx(
                    'w-full py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 active:scale-95',
                    tier.popular
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                  )}
                >
                  Get {tier.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
