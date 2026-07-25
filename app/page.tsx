import Link from 'next/link'
import {
  buildRatingMap,
  getCategories,
  getHosts,
  getListings,
  getListingsByHost,
  getMetafieldValue,
  getReviews,
} from '@/lib/cosmic'
import SearchBar from '@/components/SearchBar'
import ListingGrid from '@/components/ListingGrid'
import HostCard from '@/components/HostCard'
import ReviewCard from '@/components/ReviewCard'
import type { Host } from '@/types'

export default async function HomePage() {
  const [listings, categories, reviews, hosts] = await Promise.all([
    getListings(),
    getCategories(),
    getReviews(),
    getHosts(),
  ])

  const ratings = buildRatingMap(reviews)
  const guestFavorites = listings.filter((listing) => Boolean(listing.metadata?.guest_favorite))
  const otherListings = listings.filter((listing) => !listing.metadata?.guest_favorite)
  const featuredHosts = hosts.slice(0, 3)
  const hostListingCounts = await Promise.all(
    featuredHosts.map(async (host: Host) => {
      const hostListings = await getListingsByHost(host.id)
      return { id: host.id, count: hostListings.length }
    })
  )
  const countsById: Record<string, number> = {}
  for (const entry of hostListingCounts) {
    countsById[entry.id] = entry.count
  }

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-brand-light to-white">
        <div className="shell py-14 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 inline-flex items-center gap-2 rounded-pill bg-white px-4 py-1.5 text-xs font-semibold text-brand shadow-pill">
              🏡 {listings.length} stays · {reviews.length} guest reviews
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Get a Staycation for every kind of trip
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-ink-soft sm:text-lg">
              Handpicked cabins, beach houses, city apartments and unique homes — hosted by people
              who love where they live.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-4xl">
            <SearchBar variant="hero" />
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="shell pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Browse by vibe</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Inspiration for future getaways, organized by the kind of stay you want.
              </p>
            </div>
            <Link
              href="/categories"
              className="hidden shrink-0 text-sm font-semibold text-ink underline hover:text-brand sm:inline"
            >
              See all categories
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {categories.map((category) => {
              if (!category?.slug) return null
              const label = getMetafieldValue(category.metadata?.name) || category.title
              const hero = category.metadata?.hero_image
              const icon = getMetafieldValue(category.metadata?.icon) || '🏠'
              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="group overflow-hidden rounded-xl2 border border-line bg-white transition-shadow hover:shadow-float"
                >
                  <div className="relative aspect-square overflow-hidden bg-shell">
                    {hero?.imgix_url ? (
                      <img
                        src={`${hero.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                        alt={label}
                        width={400}
                        height={400}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-4xl">
                        {icon}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 px-4 py-3">
                    <span aria-hidden="true">{icon}</span>
                    <span className="truncate text-sm font-semibold text-ink">{label}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* Guest favorites */}
      {guestFavorites.length > 0 && (
        <section className="shell pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Guest favorites</h2>
              <p className="mt-1 text-sm text-ink-muted">
                The most loved homes on Staycation, according to guests.
              </p>
            </div>
            <Link
              href="/listings"
              className="hidden shrink-0 text-sm font-semibold text-ink underline hover:text-brand sm:inline"
            >
              Show all
            </Link>
          </div>
          <div className="mt-6">
            <ListingGrid listings={guestFavorites.slice(0, 10)} ratings={ratings} />
          </div>
        </section>
      )}

      {/* All / popular stays */}
      <section className="shell pt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">Popular stays</h2>
            <p className="mt-1 text-sm text-ink-muted">Fresh finds ready for your next getaway.</p>
          </div>
          <Link
            href="/listings"
            className="hidden shrink-0 text-sm font-semibold text-ink underline hover:text-brand sm:inline"
          >
            Show all
          </Link>
        </div>
        <div className="mt-6">
          <ListingGrid
            listings={(otherListings.length > 0 ? otherListings : listings).slice(0, 10)}
            ratings={ratings}
          />
        </div>
      </section>

      {/* Hosts */}
      {featuredHosts.length > 0 && (
        <section className="shell pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Meet your hosts</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Superhosts and local experts who make every stay memorable.
              </p>
            </div>
            <Link
              href="/hosts"
              className="hidden shrink-0 text-sm font-semibold text-ink underline hover:text-brand sm:inline"
            >
              All hosts
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredHosts.map((host) => (
              <HostCard key={host.id} host={host} listingCount={countsById[host.id] ?? 0} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="shell pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">What guests are saying</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Real reviews from real stays across the Staycation community.
              </p>
            </div>
            <Link
              href="/reviews"
              className="hidden shrink-0 text-sm font-semibold text-ink underline hover:text-brand sm:inline"
            >
              All reviews
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 6).map((review) => (
              <ReviewCard key={review.id} review={review} showListing />
            ))}
          </div>
        </section>
      )}
    </>
  )
}