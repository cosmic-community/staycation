'use client'

import { useState } from 'react'

interface FavoriteButtonProps {
  label?: string
}

export default function FavoriteButton({ label = 'Save to wishlist' }: FavoriteButtonProps) {
  const [saved, setSaved] = useState<boolean>(false)

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={saved}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        setSaved((previous) => !previous)
      }}
      className="absolute right-3 top-3 z-10 rounded-full p-1 transition-transform hover:scale-110"
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-6 w-6"
        style={{
          fill: saved ? '#FF385C' : 'rgba(0,0,0,0.5)',
          stroke: '#FFFFFF',
          strokeWidth: 2,
        }}
      >
        <path d="M16 28c7-4.7 11-9.3 11-14a6 6 0 0 0-11-3.3A6 6 0 0 0 5 14c0 4.7 4 9.3 11 14z" />
      </svg>
    </button>
  )
}