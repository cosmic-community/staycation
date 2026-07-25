import type { Listing, RatingMap } from '@/types'
import ListingCard from '@/components/ListingCard'

interface ListingGridProps {
  listings: Listing[]
  ratings?: RatingMap
  emptyMessage?: string
}

export default function ListingGrid({
  listings,
  ratings = {},
  emptyMessage = 'No stays found. Try adjusting your search.',
}: ListingGridProps) {
  if (!listings || listings.length === 0) {
    return (
      <div className="rounded-xl2 border border-line bg-shell px-6 py-16 text-center">
        <p className="text-lg font-semibold text-ink">Nothing here yet</p>
        <p className="mt-2 text-sm text-ink-muted">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {listings.map((listing) => {
        if (!listing || !listing.id) return null
        const summary = ratings[listing.id]
        return (
          <ListingCard
            key={listing.id}
            listing={listing}
            rating={summary?.average}
            reviewCount={summary?.count}
          />
        )
      })}
    </div>
  )
}