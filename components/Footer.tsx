import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-line bg-shell">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>Help Center</li>
            <li>AirCover for guests</li>
            <li>Anti-discrimination</li>
            <li>Disability support</li>
            <li>Cancellation options</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Discover</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>
              <Link href="/listings" className="hover:text-ink hover:underline">
                All stays
              </Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-ink hover:underline">
                Browse categories
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-ink hover:underline">
                Guest reviews
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Hosting</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>
              <Link href="/hosts" className="hover:text-ink hover:underline">
                Meet our hosts
              </Link>
            </li>
            <li>Staycation your home</li>
            <li>Hosting resources</li>
            <li>Community forum</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Staycation</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>Newsroom</li>
            <li>New features</li>
            <li>Careers</li>
            <li>Investors</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-sm text-ink-muted sm:flex-row">
          <p>© {year} Staycation, Inc. · Privacy · Terms · Sitemap</p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true">🌐</span> English (US) · $ USD
          </p>
        </div>
      </div>
    </footer>
  )
}