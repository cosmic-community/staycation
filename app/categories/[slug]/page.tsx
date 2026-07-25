// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  buildRatingMap,
  getCategory,
  getListingsByCategory,
  getMetafieldValue,
  getReviews,
} from '@/lib/cosmic'
import ListingGrid from '@/components/ListingGrid'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) {
    return { title: 'Category not found · Staycation' }
  }
  const name = getMetafieldValue(category.metadata?.name) || category.title
  return {
    title: `${name} stays · Staycation`,
    description:
      getMetafieldValue(category.metadata?.description).slice(0, 155) ||
      `Browse ${name} homes on Staycation.`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: category.id, object_type: 'categories' }),
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const [listings, reviews] = await Promise.all([
    getListingsByCategory(category.id),
    getReviews(),
  ])
  const ratings = buildRatingMap(reviews)

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const icon = getMetafieldValue(category.metadata?.icon) || '🏠'
  const hero = category.metadata?.hero_image

  return (
    <div>
      <section className="relative overflow-hidden bg-ink">
        {hero?.imgix_url ? (
          <img
            src={`${hero.imgix_url}?w=2400&h=900&fit=crop&auto=format,compress`}
            alt={name}
            width={1200}
            height={450}
            className="h-[280px] w-full object-cover opacity-70 sm:h-[360px]"
          />
        ) : (
          <div className="h-[220px] w-full bg-gradient-to-r from-brand to-brand-darker" />
        )}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent">
          <div className="shell pb-8">
            <p className="mb-2 text-3xl" aria-hidden="true">
              {icon}
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{name}</h1>
            {description && (
              <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">{description}</p>
            )}
          </div>
        </div>
      </section>

      <div className="shell py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-ink">
            {listings.length} {listings.length === 1 ? 'stay' : 'stays'} in {name}
          </h2>
          <Link
            href="/categories"
            className="text-sm font-semibold text-ink underline hover:text-brand"
          >
            ← All categories
          </Link>
        </div>

        <ListingGrid
          listings={listings}
          ratings={ratings}
          emptyMessage={`No ${name} stays are published yet. Check back soon.`}
        />
      </div>
    </div>
  )
}