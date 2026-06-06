import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import CalendarComponent from '../components/CalendarComponent'
import TimeSlotPicker from '../components/TimeSlotPicker'
import { services, timeSlots, artists } from '../data'
import { format } from 'date-fns'
import clsx from 'clsx'
import toast from 'react-hot-toast'

const BOOKED = ['10:00 AM', '11:30 AM', '2:00 PM', '4:00 PM']

export default function BookingPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const [selectedService, setSelectedService] = useState(location.state?.service || services[0])
  const [selectedDate,    setSelectedDate]    = useState(null)
  const [selectedTime,    setSelectedTime]    = useState(null)
  const [selectedArtist,  setSelectedArtist]  = useState(artists[0])
  const [notes,           setNotes]           = useState('')
  const [step,            setStep]            = useState(1)

  const canNext1 = selectedService && selectedDate && selectedTime
  const canNext2 = selectedArtist

  const handleContinue = () => {
    if (step === 1 && canNext1) setStep(2)
    else if (step === 2 && canNext2) {
      navigate('/checkout', {
        state: {
          service:  selectedService,
          date:     format(selectedDate, 'MMMM d, yyyy'),
          time:     selectedTime,
          artist:   selectedArtist.name,
          notes,
        },
      })
    } else {
      toast.error('Please complete all selections')
    }
  }

  return (
    <div className="min-h-screen pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2 block">Reservation</span>
          <h1 className="font-serif text-3xl md:text-4xl text-white">Book Your Experience</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-10">
          {['Select Service & Time', 'Choose Artist'].map((label, i) => {
            const s = i + 1
            const active = step === s
            const done   = step > s
            return (
              <div key={s} className="flex items-center gap-3">
                <div className={clsx(
                  'flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  active ? 'bg-amber-400/15 border border-amber-400/30 text-amber-400'
                         : done  ? 'text-emerald-400' : 'text-white/30'
                )}>
                  <div className={clsx(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                    active ? 'bg-amber-400 text-black'
                           : done ? 'bg-emerald-400/20 text-emerald-400' : 'bg-white/10 text-white/30'
                  )}>
                    {done ? '✓' : s}
                  </div>
                  <span className="hidden sm:block">{label}</span>
                </div>
                {i < 1 && <div className="w-8 h-px bg-white/10" />}
              </div>
            )
          })}
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left: Service + Calendar */}
            <div className="lg:col-span-3 space-y-6">
              {/* Service selector */}
              <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-4">Select Service</h3>
                <div className="space-y-2">
                  {services.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedService(s)}
                      className={clsx(
                        'w-full flex items-center gap-4 p-3 rounded-xl transition-all text-left',
                        selectedService?.id === s.id
                          ? 'bg-amber-400/10 border border-amber-400/30'
                          : 'hover:bg-white/5 border border-transparent'
                      )}
                    >
                      <img src={s.image} alt={s.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate">{s.name}</div>
                        <div className="text-white/40 text-xs">{s.duration} min · ${s.price}</div>
                      </div>
                      {selectedService?.id === s.id && (
                        <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
                          <div className="w-2 h-2 bg-black rounded-full" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calendar */}
              <div>
                <h3 className="text-white font-semibold mb-3">Select Date</h3>
                <CalendarComponent selected={selectedDate} onSelect={setSelectedDate} />
              </div>
            </div>

            {/* Right: Time slots + summary */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-4">
                  {selectedDate ? `Available Times — ${format(selectedDate, 'MMM d')}` : 'Select a date first'}
                </h3>
                {selectedDate ? (
                  <TimeSlotPicker
                    slots={timeSlots}
                    selected={selectedTime}
                    onSelect={setSelectedTime}
                    booked={BOOKED}
                  />
                ) : (
                  <div className="text-center py-8 text-white/25 text-sm">
                    Please select a date to view available times
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-3">Special Requests</h3>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Any special requests or preferences..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-400/50 transition-all resize-none"
                />
              </div>

              {/* Summary card */}
              {(selectedService || selectedDate || selectedTime) && (
                <div className="bg-amber-400/5 border border-amber-400/20 rounded-2xl p-5 space-y-3">
                  <h4 className="text-amber-400 text-sm font-semibold">Booking Summary</h4>
                  {selectedService && <div className="flex justify-between text-sm"><span className="text-white/50">Service</span><span className="text-white font-medium">{selectedService.name}</span></div>}
                  {selectedDate    && <div className="flex justify-between text-sm"><span className="text-white/50">Date</span><span className="text-white font-medium">{format(selectedDate, 'MMM d, yyyy')}</span></div>}
                  {selectedTime    && <div className="flex justify-between text-sm"><span className="text-white/50">Time</span><span className="text-white font-medium">{selectedTime}</span></div>}
                  {selectedService && <div className="flex justify-between text-sm border-t border-amber-400/15 pt-3"><span className="text-white/50">Estimated</span><span className="text-amber-400 font-bold">${selectedService.price}</span></div>}
                </div>
              )}

              <button
                onClick={handleContinue}
                disabled={!canNext1}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold py-4 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
              >
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-2xl">
            <h3 className="text-white font-semibold text-lg mb-6">Choose Your Artist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {artists.map(artist => (
                <button
                  key={artist.id}
                  onClick={() => setSelectedArtist(artist)}
                  className={clsx(
                    'flex items-center gap-4 p-4 rounded-2xl border transition-all text-left',
                    selectedArtist?.id === artist.id
                      ? 'bg-amber-400/10 border-amber-400/40'
                      : 'bg-[#1a1a28] border-[#2a2a42] hover:border-amber-400/20'
                  )}
                >
                  <img src={artist.avatar} alt={artist.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-amber-400/20" />
                  <div className="flex-1">
                    <div className="text-white font-semibold text-sm mb-0.5">{artist.name}</div>
                    <div className="text-white/40 text-xs mb-1">{artist.specialty}</div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs">
                      ★ {artist.rating}
                    </div>
                  </div>
                  {selectedArtist?.id === artist.id && (
                    <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                      <div className="w-2 h-2 bg-black rounded-full" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-xl border border-white/10 text-white/60 font-medium hover:bg-white/5 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleContinue}
                disabled={!canNext2}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold py-4 rounded-xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
