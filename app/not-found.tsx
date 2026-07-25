import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="shell flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-5xl" aria-hidden="true">
        🏝️
      </p>
      <h1 className="mt-4 text-2xl font-extrabold text-ink">This page took a vacation</h1>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        We couldn&apos;t find what you were looking for. Let&apos;s get you back to browsing stays.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn-brand">
          Go home
        </Link>
        <Link href="/listings" className="btn-outline">
          Browse stays
        </Link>
      </div>
    </div>
  )
}