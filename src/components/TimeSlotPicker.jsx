import clsx from 'clsx'

export default function TimeSlotPicker({ slots, selected, onSelect, booked = [] }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {slots.map(slot => {
        const isBooked   = booked.includes(slot)
        const isSelected = selected === slot
        return (
          <button
            key={slot}
            onClick={() => !isBooked && onSelect(slot)}
            disabled={isBooked}
            className={clsx(
              'py-2.5 px-2 rounded-xl text-xs font-medium transition-all duration-200',
              isBooked   && 'bg-white/3 text-white/20 cursor-not-allowed border border-white/5',
              !isBooked && !isSelected && 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white hover:border-amber-400/30',
              isSelected && 'bg-gradient-to-br from-amber-500 to-yellow-400 text-black font-semibold border-0 shadow-lg shadow-amber-500/25'
            )}
          >
            {slot}
          </button>
        )
      })}
    </div>
  )
}
