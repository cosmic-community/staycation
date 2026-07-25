// app/hosts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  buildRatingMap,
  formatDate,
  getHost,
  getListingsByHost,
  getMetafieldValue,
  getReviews,
  toNumber,
} from '@/lib/cosmic'
import ListingGrid from '@/components/ListingGrid'

interface HostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: HostPageProps): Promise<Metadata> {
  const { slug } = await params
  const host = await getHost(slug)
  if (!host) {
    return { title: 'Host not found · Staycation' }
  }
  const name = getMetafieldValue(host.metadata?.name) || host.title
  return {
    title: `${name} · Staycation host`,
    description:
      getMetafieldValue(host.metadata?.bio).slice(0, 155) || `Stays hosted by ${name} on Staycation.`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: host.id, object_type: 'hosts' }),
    },
  }
}

export default async function HostPage({ params }: HostPageProps) {
  const { slug } = await params
  const host = await getHost(slug)

  if (!host) {
    notFound()
  }

  const [listings, reviews] = await Promise.all([getListingsByHost(host.id), getReviews()])
  const ratings = buildRatingMap(reviews)

  const name = getMetafieldValue(host.metadata?.name) || host.title
  const bio = getMetafieldValue(host.metadata?.bio)
  const location = getMetafieldValue(host.metadata?.location)
  const avatar = host.metadata?.avatar
  const isSuperhost = Boolean(host.metadata?.superhost)
  const responseRate = toNumber(host.metadata?.response_rate)
  const since = formatDate(host.metadata?.hosting_since)

  return (
    <div className="shell py-10">
      <Link href="/hosts" className="text-sm font-semibold text-ink underline hover:text-brand">
        ← All hosts
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[340px_1fr]">
        <aside className="rounded-xl2 border border-line bg-white p-8 shadow-panel lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col items-center text-center">
            {avatar?.imgix_url ? (
              <img
                src={`${avatar.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
                alt={name}
                width={160}
                height={160}
                className="h-28 w-28 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-shell text-4xl">
                👤
              </div>
            )}
            <h1 className="mt-4 text-2xl font-extrabold text-ink">{name}</h1>
            {location && <p className="mt-1 text-sm text-ink-muted">{location}</p>}
            {isSuperhost && (
              <span className="mt-3 inline-flex items-center gap-1 rounded-pill bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                🏅 Superhost
              </span>
            )}
          </div>

          <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Stays hosted</dt>
              <dd className="font-semibold text-ink">{listings.length}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Response rate</dt>
              <dd className="font-semibold text-ink">
                {responseRate > 0 ? `${responseRate}%` : '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Hosting since</dt>
              <dd className="font-semibold text-ink">{since || '—'}</dd>
            </div>
          </dl>
        </aside>

        <div>
          {bio && (
            <section className="border-b border-line pb-8">
              <h2 className="text-xl font-semibold text-ink">About {name}</h2>
              <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">
                {bio}
              </p>
            </section>
          )}

          <section className="pt-8">
            <h2 className="mb-6 text-xl font-semibold text-ink">
              {name}&apos;s stays ({listings.length})
            </h2>
            <ListingGrid
              listings={listings}
              ratings={ratings}
              emptyMessage={`${name} hasn't published any stays yet.`}
            />
          </section>
        </div>
      </div>
    </div>
  )
}