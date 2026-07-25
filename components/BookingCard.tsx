'use client'

import { useMemo, useState } from 'react'

interface BookingCardProps {
  price: number
  maxGuests: number
  rating?: number
  reviewCount?: number
  instantBook?: boolean
}

export default function BookingCard({
  price,
  maxGuests,
  rating,
  reviewCount,
  instantBook = false,
}: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<string>('')
  const [checkOut, setCheckOut] = useState<string>('')
  const [guests, setGuests] = useState<number>(1)
  const [message, setMessage] = useState<string>('')

  const nights = useMemo<number>(() => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn).getTime()
    const end = new Date(checkOut).getTime()
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0
    return Math.round((end - start) / (1000 * 60 * 60 * 24))
  }, [checkIn, checkOut])

  const subtotal = nights * price
  const serviceFee = Math.round(subtotal * 0.12)
  const total = subtotal + serviceFee

  const handleReserve = () => {
    if (nights === 0) {
      setMessage('Please select valid check-in and check-out dates.')
      return
    }
    setMessage(
      instantBook
        ? `Instant book request sent for ${nights} ${nights === 1 ? 'night' : 'nights'} · ${guests} ${guests === 1 ? 'guest' : 'guests'}.`
        : `Request sent to the host for ${nights} ${nights === 1 ? 'night' : 'nights'} · ${guests} ${guests === 1 ? 'guest' : 'guests'}.`
    )
  }

  const guestOptions: number[] = []
  const cap = maxGuests > 0 ? maxGuests : 8
  for (let i = 1; i <= cap; i += 1) {
    guestOptions.push(i)
  }

  return (
    <aside className="rounded-xl2 border border-line bg-white p-6 shadow-panel">
      <div className="flex items-baseline justify-between">
        <p className="text-xl font-semibold text-ink">
          ${price.toLocaleString('en-US')}
          <span className="text-base font-normal text-ink-muted"> night</span>
        </p>
        {rating && rating > 0 ? (
          <p className="text-sm text-ink-muted">
            ★ {rating.toFixed(2)}
            {reviewCount ? ` · ${reviewCount} reviews` : ''}
          </p>
        ) : null}
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
          <label className="block px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
              Check-in
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(event) => setCheckIn(event.target.value)}
              className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none"
            />
          </label>
          <label className="block px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
              Checkout
            </span>
            <input
              type="date"
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
              className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none"
            />
          </label>
        </div>
        <label className="block px-4 py-3">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
            Guests
          </span>
          <select
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none"
          >
            {guestOptions.map((option) => (
              <option key={option} value={option}>
                {option} {option === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={handleReserve}
        className="mt-4 w-full rounded-lg bg-brand px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        {instantBook ? 'Instant book' : 'Request to book'}
      </button>

      <p className="mt-3 text-center text-xs text-ink-muted">You won&apos;t be charged yet</p>

      {nights > 0 && (
        <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
          <div className="flex justify-between text-ink-soft">
            <dt className="underline">
              ${price.toLocaleString('en-US')} × {nights} {nights === 1 ? 'night' : 'nights'}
            </dt>
            <dd>${subtotal.toLocaleString('en-US')}</dd>
          </div>
          <div className="flex justify-between text-ink-soft">
            <dt className="underline">Staycation service fee</dt>
            <dd>${serviceFee.toLocaleString('en-US')}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
            <dt>Total before taxes</dt>
            <dd>${total.toLocaleString('en-US')}</dd>
          </div>
        </dl>
      )}

      {message && (
        <p className="mt-4 rounded-lg bg-brand-light px-4 py-3 text-sm text-brand-darker">{message}</p>
      )}
    </aside>
  )
}