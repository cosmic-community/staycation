// app/listings/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  buildRatingMap,
  formatDate,
  getListing,
  getMetafieldValue,
  getReviewsForListing,
  relatedObject,
  toNumber,
  toStringArray,
} from '@/lib/cosmic'
import PhotoGallery from '@/components/PhotoGallery'
import BookingCard from '@/components/BookingCard'
import AmenityList from '@/components/AmenityList'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'
import type { Category, CosmicImage, Host } from '@/types'

interface ListingPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { slug } = await params
  const listing = await getListing(slug)
  if (!listing) {
    return { title: 'Stay not found · Staycation' }
  }
  const name = getMetafieldValue(listing.metadata?.name) || listing.title
  const description = getMetafieldValue(listing.metadata?.description).slice(0, 155)
  return {
    title: `${name} · Staycation`,
    description: description || `Book ${name} on Staycation.`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: listing.id, object_type: 'listings' }),
    },
  }
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { slug } = await params
  const listing = await getListing(slug)

  if (!listing) {
    notFound()
  }

  const reviews = await getReviewsForListing(listing.id)
  const ratingMap = buildRatingMap(reviews)
  const summary = ratingMap[listing.id]

  const name = getMetafieldValue(listing.metadata?.name) || listing.title
  const description = getMetafieldValue(listing.metadata?.description)
  const location = getMetafieldValue(listing.metadata?.location)
  const price = toNumber(listing.metadata?.price_per_night)
  const guests = toNumber(listing.metadata?.guests)
  const bedrooms = toNumber(listing.metadata?.bedrooms)
  const bathrooms = toNumber(listing.metadata?.bathrooms)
  const amenities = toStringArray(listing.metadata?.amenities)
  const instantBook = Boolean(listing.metadata?.instant_book)
  const isGuestFavorite = Boolean(listing.metadata?.guest_favorite)
  const category = relatedObject<Category>(listing.metadata?.category)
  const host = relatedObject<Host>(listing.metadata?.host)

  const gallery: CosmicImage[] = []
  const featured = listing.metadata?.featured_image
  if (featured?.imgix_url) gallery.push(featured)
  const photoGallery = listing.metadata?.photo_gallery
  if (Array.isArray(photoGallery)) {
    for (const photo of photoGallery) {
      if (photo?.imgix_url && photo.imgix_url !== featured?.imgix_url) {
        gallery.push(photo)
      }
    }
  }

  return (
    <div className="shell py-8">
      <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
        <Link href="/listings" className="hover:text-ink hover:underline">
          Stays
        </Link>
        {category?.slug && (
          <>
            <span>/</span>
            <Link href={`/categories/${category.slug}`} className="hover:text-ink hover:underline">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-ink">{name}</span>
      </nav>

      <header className="mb-5">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <StarRating rating={summary?.average} count={summary?.count} size="md" />
          {location && <span className="font-medium underline">{location}</span>}
          {isGuestFavorite && (
            <span className="rounded-pill bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
              Guest favorite
            </span>
          )}
          {instantBook && (
            <span className="rounded-pill bg-shell px-3 py-1 text-xs font-semibold text-ink">
              ⚡ Instant book
            </span>
          )}
        </div>
      </header>

      <PhotoGallery photos={gallery} title={name} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_384px]">
        <div>
          <section className="border-b border-line pb-8">
            <h2 className="text-xl font-semibold text-ink">
              {category ? getMetafieldValue(category.metadata?.name) || category.title : 'Entire place'}
              {location ? ` in ${location}` : ''}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {guests > 0 ? `${guests} guests` : 'Flexible capacity'}
              {bedrooms > 0 ? ` · ${bedrooms} ${bedrooms === 1 ? 'bedroom' : 'bedrooms'}` : ''}
              {bathrooms > 0 ? ` · ${bathrooms} ${bathrooms === 1 ? 'bath' : 'baths'}` : ''}
            </p>
          </section>

          {host && (
            <section className="flex flex-wrap items-center gap-4 border-b border-line py-8">
              {host.metadata?.avatar?.imgix_url ? (
                <img
                  src={`${host.metadata.avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(host.metadata?.name) || host.title}
                  width={80}
                  height={80}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-shell text-xl">
                  👤
                </div>
              )}
              <div className="min-w-0">
                <p className="text-base font-semibold text-ink">
                  Hosted by {getMetafieldValue(host.metadata?.name) || host.title}
                </p>
                <p className="text-sm text-ink-muted">
                  {Boolean(host.metadata?.superhost) ? 'Superhost · ' : ''}
                  {formatDate(host.metadata?.hosting_since)
                    ? `Hosting since ${formatDate(host.metadata?.hosting_since)}`
                    : 'Local host'}
                </p>
              </div>
              {host.slug && (
                <Link
                  href={`/hosts/${host.slug}`}
                  className="ml-auto rounded-lg border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-shell"
                >
                  View profile
                </Link>
              )}
            </section>
          )}

          {description && (
            <section className="border-b border-line py-8">
              <h2 className="text-xl font-semibold text-ink">About this place</h2>
              <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">
                {description}
              </p>
            </section>
          )}

          <section className="border-b border-line py-8">
            <h2 className="mb-5 text-xl font-semibold text-ink">What this place offers</h2>
            <AmenityList amenities={amenities} />
          </section>

          <section className="py-8">
            <div className="mb-6 flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl font-semibold text-ink">
                {summary?.count
                  ? `★ ${summary.average.toFixed(2)} · ${summary.count} ${summary.count === 1 ? 'review' : 'reviews'}`
                  : 'No reviews yet'}
              </h2>
            </div>
            {reviews.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-muted">
                Be the first to review this stay after your visit.
              </p>
            )}
          </section>
        </div>

        <div className="lg:sticky lg:top-32 lg:self-start">
          <BookingCard
            price={price}
            maxGuests={guests}
            rating={summary?.average}
            reviewCount={summary?.count}
            instantBook={instantBook}
          />
        </div>
      </div>
    </div>
  )
}