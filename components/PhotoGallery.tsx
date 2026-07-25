'use client'

import { useState } from 'react'
import type { CosmicImage } from '@/types'

interface PhotoGalleryProps {
  photos: CosmicImage[]
  title: string
}

export default function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!photos || photos.length === 0) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl2 bg-shell text-5xl">
        🏠
      </div>
    )
  }

  const hero = photos[0]
  const rest = photos.slice(1, 5)
  const activePhoto = openIndex !== null ? photos[openIndex] : undefined

  return (
    <>
      <div className="grid gap-2 overflow-hidden rounded-xl2 md:grid-cols-2">
        {hero?.imgix_url && (
          <button
            type="button"
            onClick={() => setOpenIndex(0)}
            className="group relative block h-full w-full"
            aria-label={`View photo 1 of ${title}`}
          >
            <img
              src={`${hero.imgix_url}?w=1600&h=1200&fit=crop&auto=format,compress`}
              alt={`${title} photo 1`}
              width={800}
              height={600}
              className="h-full max-h-[520px] w-full object-cover transition-opacity group-hover:opacity-90"
            />
          </button>
        )}

        {rest.length > 0 && (
          <div className="hidden grid-cols-2 gap-2 md:grid">
            {rest.map((photo, index) => {
              if (!photo?.imgix_url) return null
              return (
                <button
                  key={`${photo.imgix_url}-${index}`}
                  type="button"
                  onClick={() => setOpenIndex(index + 1)}
                  className="group relative block h-full w-full"
                  aria-label={`View photo ${index + 2} of ${title}`}
                >
                  <img
                    src={`${photo.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={`${title} photo ${index + 2}`}
                    width={400}
                    height={300}
                    loading="lazy"
                    className="h-full max-h-[256px] w-full object-cover transition-opacity group-hover:opacity-90"
                  />
                </button>
              )
            })}
          </div>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setOpenIndex(0)}
            className="rounded-lg border border-ink bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-shell"
          >
            Show all {photos.length} photos
          </button>
        </div>
      )}

      {activePhoto?.imgix_url && openIndex !== null && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95 p-4 animate-fade-in">
          <div className="flex items-center justify-between text-white">
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              className="rounded-full p-2 text-2xl leading-none transition-colors hover:bg-white/10"
              aria-label="Close gallery"
            >
              ×
            </button>
            <span className="text-sm">
              {openIndex + 1} / {photos.length}
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setOpenIndex((openIndex - 1 + photos.length) % photos.length)}
              className="rounded-full bg-white/10 px-4 py-3 text-white transition-colors hover:bg-white/20"
              aria-label="Previous photo"
            >
              ‹
            </button>
            <img
              src={`${activePhoto.imgix_url}?w=2000&h=1400&fit=max&auto=format,compress`}
              alt={`${title} photo ${openIndex + 1}`}
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => setOpenIndex((openIndex + 1) % photos.length)}
              className="rounded-full bg-white/10 px-4 py-3 text-white transition-colors hover:bg-white/20"
              aria-label="Next photo"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  )
}