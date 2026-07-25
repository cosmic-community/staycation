import Link from 'next/link'
import type { Listing } from '@/types'
import { formatPrice, getMetafieldValue, relatedObject, toNumber } from '@/lib/cosmic'
import type { Category } from '@/types'
import StarRating from '@/components/StarRating'
import FavoriteButton from '@/components/FavoriteButton'

interface ListingCardProps {
  listing: Listing
  rating?: number
  reviewCount?: number
}

export default function ListingCard({ listing, rating, reviewCount }: ListingCardProps) {
  if (!listing || !listing.slug) {
    return null
  }

  const name = getMetafieldValue(listing.metadata?.name) || listing.title
  const location = getMetafieldValue(listing.metadata?.location)
  const image = listing.metadata?.featured_image
  const category = relatedObject<Category>(listing.metadata?.category)
  const categoryLabel = category
    ? getMetafieldValue(category.metadata?.name) || category.title
    : ''
  const beds = toNumber(listing.metadata?.bedrooms)
  const isGuestFavorite = Boolean(listing.metadata?.guest_favorite)

  return (
    <Link href={`/listings/${listing.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-xl2 bg-shell">
        <FavoriteButton label={`Save ${name}`} />
        {isGuestFavorite && (
          <span className="absolute left-3 top-3 z-10 rounded-pill bg-white px-3 py-1 text-[11px] font-semibold text-ink shadow-pill">
            Guest favorite
          </span>
        )}
        {image?.imgix_url ? (
          <img
            src={`${image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
            alt={name}
            width={600}
            height={450}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center text-4xl">🏠</div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-[15px] font-semibold text-ink">{name}</h3>
          <StarRating rating={rating} count={reviewCount} showCount={false} />
        </div>
        {location && <p className="line-clamp-1 text-sm text-ink-muted">{location}</p>}
        <p className="text-sm text-ink-muted">
          {categoryLabel ? `${categoryLabel}` : 'Entire place'}
          {beds > 0 ? ` · ${beds} ${beds === 1 ? 'bed' : 'beds'}` : ''}
        </p>
        <p className="pt-1 text-[15px] text-ink">
          <span className="font-semibold">{formatPrice(listing.metadata?.price_per_night)}</span>
          <span className="text-ink-muted"> night</span>
        </p>
      </div>
    </Link>
  )
}