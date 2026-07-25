import type { Metadata } from 'next'
import { getReviews, toNumber } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export const metadata: Metadata = {
  title: 'Guest reviews · Staycation',
  description: 'Read verified guest reviews from stays across the Staycation community.',
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  let total = 0
  let counted = 0
  for (const review of reviews) {
    const rating = toNumber(review.metadata?.rating)
    if (rating > 0) {
      total += rating
      counted += 1
    }
  }
  const average = counted > 0 ? Math.round((total / counted) * 100) / 100 : 0

  return (
    <div className="shell py-10">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Guest reviews
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
          {average > 0 ? ` · ★ ${average.toFixed(2)} average rating` : ''} across every Staycation
          home.
        </p>
      </header>

      {reviews.length === 0 ? (
        <div className="mt-10 rounded-xl2 border border-line bg-shell px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">No reviews yet</p>
          <p className="mt-2 text-sm text-ink-muted">
            Reviews added in Cosmic will show up here automatically.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showListing />
          ))}
        </div>
      )}
    </div>
  )
}