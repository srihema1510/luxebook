import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CreditCard, Lock, Shield, ChevronRight, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function CheckoutPage() {
  const { state }  = useLocation()
  const navigate   = useNavigate()
  const booking    = state || {}
  const { service, date, time, artist } = booking

  const [payMethod,  setPayMethod]  = useState('card')
  const [loading,    setLoading]    = useState(false)
  const [form,       setForm]       = useState({
    cardNumber: '', expiry: '', cvv: '', name: '', email: '', phone: '',
  })

  const subtotal  = service?.price  || 280
  const tax       = Math.round(subtotal * 0.08)
  const gratuity  = Math.round(subtotal * 0.18)
  const total     = subtotal + tax + gratuity

  const fmtCard = v => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
  const fmtExp  = v => v.replace(/\D/g, '').replace(/^(\d{2})/, '$1/').slice(0, 5)

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    navigate('/confirmed', { state: { ...booking, total } })
  }

  return (
    <div className="min-h-screen pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <span className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2 block">Secure Checkout</span>
          <h1 className="font-serif text-3xl md:text-4xl text-white">Complete Reservation</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form — Left */}
          <div className="lg:col-span-3 space-y-6">
            {/* Contact info */}
            <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <span className="w-6 h-6 bg-amber-400/15 border border-amber-400/30 rounded-lg flex items-center justify-center text-amber-400 text-xs font-bold">1</span>
                Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name',  placeholder: 'Full Name',     type: 'text' },
                  { key: 'email', placeholder: 'Email Address', type: 'email' },
                  { key: 'phone', placeholder: 'Phone Number',  type: 'tel', full: true },
                ].map(f => (
                  <input
                    key={f.key}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className={clsx(
                      'bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-400/50 transition-all',
                      f.full && 'sm:col-span-2'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Payment method */}
            <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <span className="w-6 h-6 bg-amber-400/15 border border-amber-400/30 rounded-lg flex items-center justify-center text-amber-400 text-xs font-bold">2</span>
                Payment Method
              </h3>

              <div className="flex gap-3 mb-6">
                {['card', 'apple', 'google'].map(m => (
                  <button
                    key={m}
                    onClick={() => setPayMethod(m)}
                    className={clsx(
                      'flex-1 py-2.5 rounded-xl border text-xs font-medium transition-all capitalize',
                      payMethod === m
                        ? 'bg-amber-400/10 border-amber-400/40 text-amber-400'
                        : 'bg-white/3 border-white/10 text-white/40 hover:border-white/20'
                    )}
                  >
                    {m === 'apple' ? '🍎 Apple Pay' : m === 'google' ? 'G Pay' : '💳 Card'}
                  </button>
                ))}
              </div>

              {payMethod === 'card' && (
                <div className="space-y-4">
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                    <input
                      type="text"
                      placeholder="Card Number"
                      value={form.cardNumber}
                      onChange={e => setForm(p => ({ ...p, cardNumber: fmtCard(e.target.value) }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-400/50 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={e => setForm(p => ({ ...p, expiry: fmtExp(e.target.value) }))}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-400/50 transition-all"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      maxLength={4}
                      value={form.cvv}
                      onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g,'').slice(0,4) }))}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-400/50 transition-all"
                    />
                  </div>
                </div>
              )}

              {(payMethod === 'apple' || payMethod === 'google') && (
                <div className="text-center py-6 text-white/30 text-sm bg-white/3 rounded-xl border border-white/5">
                  You will be redirected to {payMethod === 'apple' ? 'Apple Pay' : 'Google Pay'} to complete payment
                </div>
              )}

              <div className="flex items-center gap-2 mt-5 text-white/30 text-xs">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-bit SSL encryption · PCI DSS compliant</span>
              </div>
            </div>
          </div>

          {/* Summary — Right */}
          <div className="lg:col-span-2 space-y-5">
            {/* Booking details */}
            <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl overflow-hidden">
              {service && (
                <div className="relative">
                  <img src={service.image} alt={service.name} className="w-full h-36 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a28] via-transparent" />
                </div>
              )}
              <div className="p-5">
                <h4 className="text-white font-semibold mb-4">{service?.name || 'Royal Hair Treatment'}</h4>
                {[
                  { label: 'Date',   val: date   || 'Not selected' },
                  { label: 'Time',   val: time   || 'Not selected' },
                  { label: 'Artist', val: artist || 'Elena Vasquez' },
                  { label: 'Duration', val: `${service?.duration || 90} min` },
                ].map(row => (
                  <div key={row.label} className="flex justify-between py-2 border-b border-white/5 text-sm last:border-0">
                    <span className="text-white/40">{row.label}</span>
                    <span className="text-white">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price breakdown */}
            <div className="bg-[#1a1a28] border border-[#2a2a42] rounded-2xl p-5">
              <h4 className="text-white font-semibold mb-4">Price Breakdown</h4>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between"><span className="text-white/50">Subtotal</span><span className="text-white">${subtotal}</span></div>
                <div className="flex justify-between"><span className="text-white/50">Tax (8%)</span><span className="text-white">${tax}</span></div>
                <div className="flex justify-between"><span className="text-white/50">Recommended gratuity (18%)</span><span className="text-white">${gratuity}</span></div>
                <div className="flex justify-between pt-3 border-t border-white/10 text-base font-bold">
                  <span className="text-white">Total</span>
                  <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">${total}</span>
                </div>
              </div>
            </div>

            {/* Security badges */}
            <div className="flex items-center justify-center gap-4 py-2">
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <Shield className="w-3.5 h-3.5 text-emerald-400/60" /> Secure
              </div>
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <Lock className="w-3.5 h-3.5 text-emerald-400/60" /> Encrypted
              </div>
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-400/60" /> Premium
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-bold py-4 rounded-2xl hover:from-amber-400 hover:to-yellow-300 transition-all shadow-2xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:scale-100 text-base"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <>
                  Confirm &amp; Pay ${total}
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
