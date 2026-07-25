'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error.message)
  }, [error])

  return (
    <div className="shell flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-5xl" aria-hidden="true">
        🧭
      </p>
      <h1 className="mt-4 text-2xl font-extrabold text-ink">Something went off the map</h1>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        We couldn&apos;t load this page. Please try again — if it keeps happening, check your Cosmic
        environment variables.
      </p>
      <button type="button" onClick={reset} className="btn-brand mt-6">
        Try again
      </button>
    </div>
  )
}