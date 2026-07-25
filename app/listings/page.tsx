import Link from 'next/link'
import type { Metadata } from 'next'
import {
  buildRatingMap,
  getCategories,
  getListings,
  getMetafieldValue,
  getReviews,
  relatedObject,
  toNumber,
} from '@/lib/cosmic'
import ListingGrid from '@/components/ListingGrid'
import type { Category, Listing } from '@/types'

export const metadata: Metadata = {
  title: 'All stays · Staycation',
  description: 'Browse every home on Staycation — filter by destination, guests, and category.',
}

interface ListingsPageProps {
  searchParams: Promise<{ q?: string; guests?: string; category?: string; sort?: string }>
}

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const params = await searchParams
  const query = (params.q || '').trim().toLowerCase()
  const guestCount = toNumber(params.guests)
  const categorySlug = (params.category || '').trim()
  const sort = params.sort || 'recommended'

  const [allListings, reviews, categories] = await Promise.all([
    getListings(),
    getReviews(),
    getCategories(),
  ])
  const ratings = buildRatingMap(reviews)

  let filtered: Listing[] = allListings.filter((listing) => {
    if (!listing || !listing.metadata) return false

    if (query) {
      const haystack = [
        listing.title,
        getMetafieldValue(listing.metadata.name),
        getMetafieldValue(listing.metadata.location),
        getMetafieldValue(listing.metadata.description),
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }

    if (guestCount > 0) {
      const capacity = toNumber(listing.metadata.guests)
      if (capacity > 0 && capacity < guestCount) return false
    }

    if (categorySlug) {
      const category = relatedObject<Category>(listing.metadata.category)
      if (!category || category.slug !== categorySlug) return false
    }

    return true
  })

  if (sort === 'price_asc') {
    filtered = [...filtered].sort(
      (a, b) => toNumber(a.metadata?.price_per_night) - toNumber(b.metadata?.price_per_night)
    )
  } else if (sort === 'price_desc') {
    filtered = [...filtered].sort(
      (a, b) => toNumber(b.metadata?.price_per_night) - toNumber(a.metadata?.price_per_night)
    )
  } else if (sort === 'rating') {
    filtered = [...filtered].sort((a, b) => {
      const ratingA = ratings[a.id]?.average ?? 0
      const ratingB = ratings[b.id]?.average ?? 0
      return ratingB - ratingA
    })
  }

  const buildHref = (overrides: Record<string, string>): string => {
    const next = new URLSearchParams()
    if (query) next.set('q', params.q || '')
    if (params.guests) next.set('guests', params.guests)
    if (categorySlug) next.set('category', categorySlug)
    for (const key of Object.keys(overrides)) {
      const value = overrides[key]
      if (value) {
        next.set(key, value)
      } else {
        next.delete(key)
      }
    }
    const search = next.toString()
    return search ? `/listings?${search}` : '/listings'
  }

  const sortOptions: Array<{ key: string; label: string }> = [
    { key: 'recommended', label: 'Recommended' },
    { key: 'price_asc', label: 'Price: low to high' },
    { key: 'price_desc', label: 'Price: high to low' },
    { key: 'rating', label: 'Top rated' },
  ]

  return (
    <div className="shell py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {filtered.length} {filtered.length === 1 ? 'stay' : 'stays'}
          {query ? ` for “${params.q}”` : ''}
        </h1>
        <p className="text-sm text-ink-muted">
          {guestCount > 0 ? `${guestCount}+ guests · ` : ''}
          {categorySlug ? `Category: ${categorySlug.replace(/-/g, ' ')} · ` : ''}
          Prices include all Staycation fees at checkout.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {sortOptions.map((option) => (
          <Link
            key={option.key}
            href={buildHref({ sort: option.key === 'recommended' ? '' : option.key })}
            className={`rounded-pill border px-4 py-2 text-sm font-medium transition-colors ${
              sort === option.key
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-white text-ink hover:bg-shell'
            }`}
          >
            {option.label}
          </Link>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
          <Link
            href={buildHref({ category: '' })}
            className={`shrink-0 rounded-pill border px-4 py-2 text-sm transition-colors ${
              !categorySlug
                ? 'border-brand bg-brand-light text-brand'
                : 'border-line bg-white text-ink-soft hover:bg-shell'
            }`}
          >
            All categories
          </Link>
          {categories.map((category) => {
            if (!category?.slug) return null
            const label = getMetafieldValue(category.metadata?.name) || category.title
            const icon = getMetafieldValue(category.metadata?.icon) || '🏠'
            return (
              <Link
                key={category.id}
                href={buildHref({ category: category.slug })}
                className={`shrink-0 rounded-pill border px-4 py-2 text-sm transition-colors ${
                  categorySlug === category.slug
                    ? 'border-brand bg-brand-light text-brand'
                    : 'border-line bg-white text-ink-soft hover:bg-shell'
                }`}
              >
                <span className="mr-1" aria-hidden="true">
                  {icon}
                </span>
                {label}
              </Link>
            )
          })}
        </div>
      )}

      <div className="mt-8">
        <ListingGrid listings={filtered} ratings={ratings} />
      </div>
    </div>
  )
}