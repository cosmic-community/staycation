import { createBucketClient } from '@cosmicjs/sdk'
import type {
  Category,
  CosmicObject,
  Host,
  Listing,
  RatingMap,
  Review,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

const BASE_PROPS = ['id', 'slug', 'title', 'type', 'metadata', 'created_at']

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = parseFloat(value.replace(/[^0-9.\-]/g, ''))
    return Number.isFinite(parsed) ? parsed : fallback
  }
  if (typeof value === 'object' && value !== null && 'value' in value) {
    return toNumber((value as { value: unknown }).value, fallback)
  }
  return fallback
}

export function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => getMetafieldValue(item)).filter((item) => item.length > 0)
  }
  const single = getMetafieldValue(value)
  if (!single) return []
  return single
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
}

export function relatedObject<T extends CosmicObject>(value: T | string | undefined | null): T | null {
  if (value && typeof value === 'object') return value
  return null
}

export function formatPrice(value: unknown): string {
  const amount = toNumber(value)
  return `$${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function formatDate(value: unknown): string {
  const raw = getMetafieldValue(value)
  if (!raw) return ''
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return raw
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export function buildRatingMap(reviews: Review[]): RatingMap {
  const totals: Record<string, { total: number; count: number }> = {}

  for (const review of reviews) {
    if (!review || !review.metadata) continue
    const listingRef = review.metadata.listing
    const listingId =
      listingRef && typeof listingRef === 'object'
        ? listingRef.id
        : typeof listingRef === 'string'
          ? listingRef
          : ''
    if (!listingId) continue

    const rating = toNumber(review.metadata.rating)
    if (rating <= 0) continue

    const entry = totals[listingId]
    if (entry) {
      entry.total += rating
      entry.count += 1
    } else {
      totals[listingId] = { total: rating, count: 1 }
    }
  }

  const result: RatingMap = {}
  for (const key of Object.keys(totals)) {
    const entry = totals[key]
    if (!entry || entry.count === 0) continue
    result[key] = {
      average: Math.round((entry.total / entry.count) * 100) / 100,
      count: entry.count,
    }
  }
  return result
}

/* ------------------------------- Listings ------------------------------- */

export async function getListings(): Promise<Listing[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'listings' })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Listing[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch listings')
  }
}

export async function getListing(slug: string): Promise<Listing | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'listings', slug })
      .props(BASE_PROPS)
      .depth(1)
    const listing = response.object as Listing | undefined
    return listing ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch listing')
  }
}

export async function getListingsByCategory(categoryId: string): Promise<Listing[]> {
  if (!categoryId) return []
  try {
    const response = await cosmic.objects
      .find({ type: 'listings', 'metadata.category': categoryId })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Listing[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch listings by category')
  }
}

export async function getListingsByHost(hostId: string): Promise<Listing[]> {
  if (!hostId) return []
  try {
    const response = await cosmic.objects
      .find({ type: 'listings', 'metadata.host': hostId })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Listing[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch listings by host')
  }
}

/* ------------------------------ Categories ------------------------------ */

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'categories' })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Category[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch categories')
  }
}

export async function getCategory(slug: string): Promise<Category | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'categories', slug })
      .props(BASE_PROPS)
      .depth(1)
    const category = response.object as Category | undefined
    return category ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch category')
  }
}

/* -------------------------------- Hosts -------------------------------- */

export async function getHosts(): Promise<Host[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'hosts' })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Host[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch hosts')
  }
}

export async function getHost(slug: string): Promise<Host | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'hosts', slug })
      .props(BASE_PROPS)
      .depth(1)
    const host = response.object as Host | undefined
    return host ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch host')
  }
}

/* ------------------------------- Reviews ------------------------------- */

export async function getReviews(): Promise<Review[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'reviews' })
      .props(BASE_PROPS)
      .depth(1)
    const reviews = (response.objects || []) as Review[]
    return reviews.sort((a, b) => {
      const dateA = new Date(getMetafieldValue(a.metadata?.stay_date) || a.created_at || '').getTime()
      const dateB = new Date(getMetafieldValue(b.metadata?.stay_date) || b.created_at || '').getTime()
      const safeA = Number.isFinite(dateA) ? dateA : 0
      const safeB = Number.isFinite(dateB) ? dateB : 0
      return safeB - safeA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch reviews')
  }
}

export async function getReviewsForListing(listingId: string): Promise<Review[]> {
  if (!listingId) return []
  try {
    const response = await cosmic.objects
      .find({ type: 'reviews', 'metadata.listing': listingId })
      .props(BASE_PROPS)
      .depth(1)
    return (response.objects || []) as Review[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch reviews for listing')
  }
}