import Link from 'next/link'
import type { Metadata } from 'next'
import { getCategories, getListings, getMetafieldValue, relatedObject } from '@/lib/cosmic'
import type { Category } from '@/types'

export const metadata: Metadata = {
  title: 'Categories · Staycation',
  description: 'Browse Staycation homes by category — cabins, beach houses, city stays and more.',
}

export default async function CategoriesPage() {
  const [categories, listings] = await Promise.all([getCategories(), getListings()])

  const counts: Record<string, number> = {}
  for (const listing of listings) {
    const category = relatedObject<Category>(listing.metadata?.category)
    if (!category) continue
    counts[category.id] = (counts[category.id] ?? 0) + 1
  }

  return (
    <div className="shell py-10">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Inspiration for future getaways
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          Every Staycation home belongs to a category. Pick a vibe and start planning.
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="mt-10 rounded-xl2 border border-line bg-shell px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">No categories yet</p>
          <p className="mt-2 text-sm text-ink-muted">
            Add categories in Cosmic and they will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            if (!category?.slug) return null
            const label = getMetafieldValue(category.metadata?.name) || category.title
            const description = getMetafieldValue(category.metadata?.description)
            const icon = getMetafieldValue(category.metadata?.icon) || '🏠'
            const hero = category.metadata?.hero_image
            const count = counts[category.id] ?? 0

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group overflow-hidden rounded-xl2 border border-line bg-white transition-shadow hover:shadow-float"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-shell">
                  {hero?.imgix_url ? (
                    <img
                      src={`${hero.imgix_url}?w=1200&h=750&fit=crop&auto=format,compress`}
                      alt={label}
                      width={600}
                      height={375}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-5xl">
                      {icon}
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-pill bg-white px-3 py-1 text-xs font-semibold text-ink shadow-pill">
                    {count} {count === 1 ? 'stay' : 'stays'}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-ink group-hover:text-brand">
                    <span aria-hidden="true">{icon}</span>
                    {label}
                  </h2>
                  {description && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                      {description}
                    </p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}