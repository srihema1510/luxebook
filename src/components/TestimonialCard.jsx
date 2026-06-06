import { Star, Quote } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  const { name, role, avatar, rating, text } = testimonial
  return (
    <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6 hover:border-amber-400/20 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5">
      <Quote className="w-8 h-8 text-amber-400/30 mb-4" />
      <p className="text-white/70 text-sm leading-relaxed mb-6 italic">"{text}"</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400/30" />
          <div>
            <div className="text-white text-sm font-semibold">{name}</div>
            <div className="text-white/40 text-xs">{role}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>
    </div>
  )
}
