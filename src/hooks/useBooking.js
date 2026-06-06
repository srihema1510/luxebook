import { useState, useCallback } from 'react'

export function useBooking() {
  const [booking, setBooking] = useState({
    service:  null,
    date:     null,
    time:     null,
    artist:   null,
    notes:    '',
  })

  const updateBooking = useCallback((updates) => {
    setBooking(prev => ({ ...prev, ...updates }))
  }, [])

  const resetBooking = useCallback(() => {
    setBooking({ service: null, date: null, time: null, artist: null, notes: '' })
  }, [])

  const isComplete = booking.service && booking.date && booking.time && booking.artist

  return { booking, updateBooking, resetBooking, isComplete }
}
