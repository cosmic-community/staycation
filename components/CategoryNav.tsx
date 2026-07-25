import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryNavProps {
  categories: Category[]
  activeSlug?: string
}

export default function CategoryNav({ categories, activeSlug }: CategoryNavProps) {
  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <div className="border-t border-line bg-white">
      <div className="shell">
        <div className="no-scrollbar flex items-center gap-8 overflow-x-auto py-3">
          {categories.map((category) => {
            if (!category || !category.slug) return null
            const label = getMetafieldValue(category.metadata?.name) || category.title
            const icon = getMetafieldValue(category.metadata?.icon) || '🏠'
            const isActive = activeSlug === category.slug

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={`flex shrink-0 flex-col items-center gap-1 border-b-2 pb-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-ink text-ink'
                    : 'border-transparent text-ink-muted hover:border-line hover:text-ink'
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {icon}
                </span>
                <span className="whitespace-nowrap">{label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}