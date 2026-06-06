import clsx from 'clsx'

export default function GlassCard({ children, className = '', hover = true }) {
  return (
    <div className={clsx(
      'bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-2xl',
      hover && 'hover:bg-white/[0.07] hover:border-amber-400/20 transition-all duration-300',
      className
    )}>
      {children}
    </div>
  )
}
