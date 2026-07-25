import Link from 'next/link'
import type { Category } from '@/types'
import SearchBar from '@/components/SearchBar'
import CategoryNav from '@/components/CategoryNav'

interface HeaderProps {
  categories: Category[]
}

export default function Header({ categories }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-brand">
          <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current">
            <path d="M16 1c3.6 0 5.3 2.3 6.9 5.6l.4.9 4.3 9.5c1.3 2.9 1.7 4.2 1.7 5.6 0 3.4-2.5 5.9-5.9 5.9-2 0-3.9-.9-5.4-2.4l-.5-.5-1.5-1.7-1.5 1.7-.5.5c-1.5 1.5-3.4 2.4-5.4 2.4C5.2 28.5 2.7 26 2.7 22.6c0-1.4.4-2.7 1.7-5.6l4.3-9.5.4-.9C10.7 3.3 12.4 1 16 1zm0 2.7c-2 0-3.1 1.3-4.4 4.1l-.4.9-4.2 9.4c-1.1 2.5-1.4 3.5-1.4 4.5 0 2 1.3 3.2 3.2 3.2 1.2 0 2.4-.6 3.5-1.7l.4-.4 2.1-2.4-2-2.3c-1.4-1.6-2-2.7-2-4.1 0-2.6 1.9-4.4 4.6-4.4s4.6 1.8 4.6 4.4c0 1.4-.6 2.5-2 4.1l-2 2.3 2.1 2.4.4.4c1.1 1.1 2.3 1.7 3.5 1.7 1.9 0 3.2-1.2 3.2-3.2 0-1-.3-2-1.4-4.5l-4.2-9.4-.4-.9c-1.3-2.8-2.4-4.1-4.4-4.1zm0 9.5c-1.2 0-1.9.7-1.9 1.7 0 .7.3 1.3 1.2 2.4l.7.8.7-.8c.9-1.1 1.2-1.7 1.2-2.4 0-1-.7-1.7-1.9-1.7z" />
          </svg>
          <span className="hidden text-xl font-extrabold tracking-tight lg:inline">Staycation</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink md:flex">
          <Link href="/listings" className="transition-colors hover:text-brand">
            Homes
          </Link>
          <Link href="/categories" className="transition-colors hover:text-brand">
            Categories
          </Link>
          <Link href="/hosts" className="transition-colors hover:text-brand">
            Hosts
          </Link>
          <Link href="/reviews" className="transition-colors hover:text-brand">
            Reviews
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <SearchBar variant="compact" />
          </div>
          <div className="flex items-center gap-2 rounded-pill border border-line px-3 py-2 shadow-pill">
            <svg viewBox="0 0 32 32" aria-hidden="true" className="h-4 w-4 fill-current text-ink">
              <path d="M2 16h28M16 2a24 24 0 0 1 0 28A24 24 0 0 1 16 2z" fill="none" stroke="currentColor" strokeWidth={2} />
              <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth={2} />
            </svg>
            <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-ink-muted">
              <path d="M16 .7C7.6.7.7 7.6.7 16S7.6 31.3 16 31.3 31.3 24.4 31.3 16 24.4.7 16 .7zm0 28c-3.3 0-6.3-1.2-8.6-3.3 1.1-3.8 4.7-6.5 8.6-6.5s7.5 2.7 8.6 6.5c-2.3 2.1-5.3 3.3-8.6 3.3zm-4.6-14.4a4.6 4.6 0 1 1 9.2 0 4.6 4.6 0 0 1-9.2 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="sm:hidden">
        <div className="shell pb-4">
          <SearchBar variant="compact" />
        </div>
      </div>

      <CategoryNav categories={categories} />
    </header>
  )
}