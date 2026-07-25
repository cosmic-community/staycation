'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface SearchBarProps {
  variant?: 'compact' | 'hero'
  initialQuery?: string
  initialGuests?: string
}

export default function SearchBar({
  variant = 'compact',
  initialQuery = '',
  initialGuests = '',
}: SearchBarProps) {
  const router = useRouter()
  const [where, setWhere] = useState<string>(initialQuery)
  const [when, setWhen] = useState<string>('')
  const [guests, setGuests] = useState<string>(initialGuests)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (where.trim()) params.set('q', where.trim())
    if (guests.trim()) params.set('guests', guests.trim())
    const query = params.toString()
    router.push(query ? `/listings?${query}` : '/listings')
  }

  if (variant === 'hero') {
    return (
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-2 rounded-xl2 border border-line bg-white p-2 shadow-panel md:flex-row md:items-center md:rounded-pill md:p-2"
      >
        <div className="flex-1 rounded-xl2 px-5 py-3 transition-colors hover:bg-shell md:rounded-pill">
          <label className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
            Where
          </label>
          <input
            type="text"
            value={where}
            onChange={(event) => setWhere(event.target.value)}
            placeholder="Search destinations"
            className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none placeholder:text-ink-muted"
          />
        </div>
        <div className="hidden h-8 w-px bg-line md:block" />
        <div className="flex-1 rounded-xl2 px-5 py-3 transition-colors hover:bg-shell md:rounded-pill">
          <label className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
            When
          </label>
          <input
            type="date"
            value={when}
            onChange={(event) => setWhen(event.target.value)}
            className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none"
          />
        </div>
        <div className="hidden h-8 w-px bg-line md:block" />
        <div className="flex-1 rounded-xl2 px-5 py-3 transition-colors hover:bg-shell md:rounded-pill">
          <label className="block text-[11px] font-semibold uppercase tracking-wide text-ink">
            Who
          </label>
          <input
            type="number"
            min={1}
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            placeholder="Add guests"
            className="w-full border-0 bg-transparent p-0 text-sm text-ink-soft outline-none placeholder:text-ink-muted"
          />
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-pill bg-brand px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          aria-label="Search stays"
        >
          <SearchIcon />
          <span className="md:hidden lg:inline">Search</span>
        </button>
      </form>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-1 rounded-pill border border-line bg-white py-2 pl-6 pr-2 shadow-pill transition-shadow hover:shadow-float"
    >
      <input
        type="text"
        value={where}
        onChange={(event) => setWhere(event.target.value)}
        placeholder="Anywhere"
        className="w-28 border-0 bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink lg:w-32"
      />
      <span className="h-6 w-px bg-line" />
      <input
        type="number"
        min={1}
        value={guests}
        onChange={(event) => setGuests(event.target.value)}
        placeholder="Guests"
        className="w-20 border-0 bg-transparent text-sm text-ink-muted outline-none placeholder:text-ink-muted"
      />
      <button
        type="submit"
        className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark"
        aria-label="Search stays"
      >
        <SearchIcon />
      </button>
    </form>
  )
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-4 w-4 fill-none stroke-current"
      style={{ strokeWidth: 4, overflow: 'visible' }}
    >
      <path d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9" />
    </svg>
  )
}