import { useNavigate } from 'react-router-dom'
import { Award, Heart, Leaf, Users, MapPin, Phone, Mail, ArrowRight, Sparkles, Crown, Star } from 'lucide-react'

const team = [
  { name: 'Vivienne Aurore',  role: 'Founder & Creative Director', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', bio: '20 years crafting luxury beauty experiences across Paris, NYC & Dubai.' },
  { name: 'Elena Vasquez',    role: 'Master Colorist',              avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', bio: 'Internationally awarded hair artist and color specialist.' },
  { name: 'Maya Rodriguez',   role: 'Lead Esthetician',             avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80', bio: 'Skincare scientist with expertise in diamond and gold treatments.' },
  { name: 'Zara Mitchell',    role: 'Makeup Director',              avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', bio: 'Editorial makeup artist with credits in 50+ global publications.' },
]

const milestones = [
  { year: '2016', event: 'LuxeBook founded in Manhattan' },
  { year: '2018', event: 'Launched signature Gold Ritual collection' },
  { year: '2020', event: 'Expanded to 5 global locations' },
  { year: '2022', event: 'Awarded "Best Luxury Salon" — Condé Nast' },
  { year: '2024', event: 'Digital platform launch · 15,000+ clients' },
]

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* Cinematic Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80"
          alt="LuxeBook story"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/50 to-[#0a0a0f]" />
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-2 mb-6">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 text-sm">Est. 2016, New York</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl text-white font-light mb-4">
            Our <span className="italic bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">Story</span>
          </h1>
          <p className="text-white/60 max-w-xl mx-auto">Where passion for beauty meets the art of luxury</p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Our Philosophy</span>
              <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6">
                Beauty is not just an appearance — it's a feeling
              </h2>
              <p className="text-white/50 leading-relaxed mb-6">
                LuxeBook was born from a singular vision: to create a sanctuary where world-class artistry meets genuine hospitality. We believe every client deserves an experience that transcends the ordinary.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                From our 24K gold-infused treatments to our obsidian body rituals, every service is crafted with intentionality, scientific precision, and an unwavering commitment to excellence.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Award,  label: '12 Awards',    sub: 'Industry recognition' },
                  { icon: Heart,  label: '15K+ Clients', sub: 'Loyal community' },
                  { icon: Star,   label: '4.9 Rating',   sub: 'Average score' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="text-center">
                    <Icon className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                    <div className="text-white font-bold text-sm">{label}</div>
                    <div className="text-white/35 text-xs">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80"
                alt="Luxury treatment"
                className="rounded-3xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-[#1a1a28] border border-amber-400/20 rounded-2xl p-4 shadow-2xl">
                <div className="text-amber-400 font-bold text-2xl">8+</div>
                <div className="text-white/50 text-xs">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0d0d16] border-y border-white/5 px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">What We Stand For</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: 'Excellence',    desc: 'We never compromise on quality, from ingredients to artistry.' },
              { icon: Heart,    title: 'Care',          desc: 'Every client is treated as royalty, every visit as a celebration.' },
              { icon: Leaf,     title: 'Sustainability', desc: 'Luxury and responsibility can coexist. We prove it daily.' },
              { icon: Users,    title: 'Community',     desc: 'We uplift artists, empower clients, and celebrate diversity.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6 hover:border-amber-400/20 transition-all">
                <div className="w-12 h-12 bg-amber-400/10 rounded-2xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">The Artists</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white">Meet Our Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <div key={member.name} className="group text-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-28 h-28 rounded-2xl object-cover mx-auto ring-2 ring-amber-400/20 group-hover:ring-amber-400/50 transition-all"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-amber-400/0 group-hover:bg-amber-400/5 transition-all" />
                </div>
                <h3 className="text-white font-semibold mb-1">{member.name}</h3>
                <div className="text-amber-400 text-xs font-medium mb-2">{member.role}</div>
                <p className="text-white/35 text-xs leading-relaxed px-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#0d0d16] border-y border-white/5 px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">Our Journey</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white">Evolution of LuxeBook</h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/50 via-amber-400/20 to-transparent" />
            <div className="space-y-8">
              {milestones.map(m => (
                <div key={m.year} className="flex items-start gap-6 pl-2">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-amber-400/15 border-2 border-amber-400/40 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 bg-amber-400 rounded-full" />
                    </div>
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="text-amber-400 text-sm font-bold mb-1">{m.year}</div>
                    <div className="text-white/70 text-sm">{m.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact + CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Find Us</span>
            <h2 className="font-serif text-3xl text-white mb-6">Visit Our Sanctuary</h2>
            <div className="space-y-4">
              {[
                { icon: MapPin, text: '888 Fifth Avenue, Suite 1200\nNew York, NY 10065' },
                { icon: Phone,  text: '+1 (212) 555-0198' },
                { icon: Mail,   text: 'concierge@luxebook.com' },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3 text-white/60">
                  <div className="w-8 h-8 bg-amber-400/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-sm whitespace-pre-line">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1408] via-[#1a1a10] to-[#0a0a0f] border border-amber-400/20 rounded-3xl p-8 text-center">
            <Sparkles className="w-10 h-10 text-amber-400/60 mx-auto mb-4" />
            <h3 className="font-serif text-2xl text-white mb-3">Ready to Experience Luxury?</h3>
            <p className="text-white/40 text-sm mb-6">Book your first treatment and discover why our clients return time and again.</p>
            <button
              onClick={() => navigate('/booking')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold px-6 py-3.5 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 hover:scale-105"
            >
              Book Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
