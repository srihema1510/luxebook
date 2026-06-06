import clsx from 'clsx'

export default function KPIWidget({ label, value, change, trend, icon: Icon, color = 'amber' }) {
  const colors = {
    amber:  { bg: 'bg-amber-400/10',  text: 'text-amber-400',  border: 'border-amber-400/20' },
    purple: { bg: 'bg-purple-400/10', text: 'text-purple-400', border: 'border-purple-400/20' },
    teal:   { bg: 'bg-teal-400/10',   text: 'text-teal-400',   border: 'border-teal-400/20' },
    blue:   { bg: 'bg-blue-400/10',   text: 'text-blue-400',   border: 'border-blue-400/20' },
  }
  const c = colors[color] || colors.amber

  return (
    <div className={clsx('bg-[#1a1a28] border rounded-2xl p-6 hover:border-amber-400/20 transition-all duration-300', c.border)}>
      <div className="flex items-start justify-between mb-4">
        <div className={clsx('w-11 h-11 rounded-xl flex items-center justify-center', c.bg)}>
          <Icon className={clsx('w-5 h-5', c.text)} />
        </div>
        <span className={clsx(
          'text-xs font-semibold px-2.5 py-1 rounded-full',
          trend === 'up'
            ? 'bg-emerald-400/10 text-emerald-400'
            : 'bg-red-400/10 text-red-400'
        )}>
          {change}
        </span>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-white/40 text-sm">{label}</div>
    </div>
  )
}
