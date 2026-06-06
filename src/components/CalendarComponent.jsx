import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isBefore, startOfDay, addMonths, subMonths, getDay } from 'date-fns'
import clsx from 'clsx'

export default function CalendarComponent({ selected, onSelect }) {
  const [current, setCurrent] = useState(new Date())
  const today = startOfDay(new Date())

  const monthStart = startOfMonth(current)
  const monthEnd   = endOfMonth(current)
  const days       = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPad   = getDay(monthStart) // 0=Sun

  return (
    <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => setCurrent(subMonths(current, 1))}
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-white font-semibold text-sm">
          {format(current, 'MMMM yyyy')}
        </span>
        <button
          onClick={() => setCurrent(addMonths(current, 1))}
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 mb-2">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="text-center text-white/30 text-xs font-medium py-1">{d}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
        {days.map(day => {
          const isPast   = isBefore(day, today)
          const isToday  = isSameDay(day, today)
          const isSel    = selected && isSameDay(day, selected)
          return (
            <button
              key={day.toISOString()}
              onClick={() => !isPast && onSelect(day)}
              disabled={isPast}
              className={clsx(
                'aspect-square w-full flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200',
                isPast  && 'text-white/15 cursor-not-allowed',
                !isPast && !isSel && !isToday && 'text-white/70 hover:bg-white/5 hover:text-white',
                isToday && !isSel && 'text-amber-400 bg-amber-400/10 border border-amber-400/30',
                isSel   && 'bg-gradient-to-br from-amber-500 to-yellow-400 text-black font-bold shadow-lg shadow-amber-500/30'
              )}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>
    </div>
  )
}
