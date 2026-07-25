import Link from 'next/link'
import type { Listing, Review } from '@/types'
import { formatDate, getMetafieldValue, relatedObject, toNumber } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

interface ReviewCardProps {
  review: Review
  showListing?: boolean
}

export default function ReviewCard({ review, showListing = false }: ReviewCardProps) {
  if (!review || !review.id) return null

  const reviewer = getMetafieldValue(review.metadata?.reviewer_name) || review.title
  const text = getMetafieldValue(review.metadata?.review_text)
  const rating = toNumber(review.metadata?.rating)
  const stayDate = formatDate(review.metadata?.stay_date)
  const avatar = review.metadata?.reviewer_avatar
  const listing = relatedObject<Listing>(review.metadata?.listing)

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl2 border border-line bg-white p-6">
      <div className="flex items-center gap-3">
        {avatar?.imgix_url ? (
          <img
            src={`${avatar.imgix_url}?w=112&h=112&fit=crop&auto=format,compress`}
            alt={reviewer}
            width={56}
            height={56}
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-shell text-lg">
            🙂
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{reviewer}</p>
          {stayDate && <p className="text-xs text-ink-muted">Stayed {stayDate}</p>}
        </div>
      </div>

      <StarRating rating={rating} size="sm" showCount={false} />

      {text && <p className="line-clamp-6 text-sm leading-relaxed text-ink-soft">{text}</p>}

      {showListing && listing?.slug && (
        <Link
          href={`/listings/${listing.slug}`}
          className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
        >
          {getMetafieldValue(listing.metadata?.name) || listing.title} →
        </Link>
      )}
    </article>
  )
}