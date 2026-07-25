import Link from 'next/link'
import type { Host } from '@/types'
import { formatDate, getMetafieldValue, toNumber } from '@/lib/cosmic'

interface HostCardProps {
  host: Host
  listingCount?: number
}

export default function HostCard({ host, listingCount }: HostCardProps) {
  if (!host || !host.slug) return null

  const name = getMetafieldValue(host.metadata?.name) || host.title
  const location = getMetafieldValue(host.metadata?.location)
  const bio = getMetafieldValue(host.metadata?.bio)
  const avatar = host.metadata?.avatar
  const isSuperhost = Boolean(host.metadata?.superhost)
  const responseRate = toNumber(host.metadata?.response_rate)
  const since = formatDate(host.metadata?.hosting_since)

  return (
    <Link
      href={`/hosts/${host.slug}`}
      className="group flex flex-col gap-4 rounded-xl2 border border-line bg-white p-6 transition-shadow hover:shadow-float"
    >
      <div className="flex items-center gap-4">
        {avatar?.imgix_url ? (
          <img
            src={`${avatar.imgix_url}?w=176&h=176&fit=crop&auto=format,compress`}
            alt={name}
            width={88}
            height={88}
            loading="lazy"
            className="h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-shell text-2xl">
            👤
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-ink group-hover:text-brand">{name}</p>
          {location && <p className="truncate text-sm text-ink-muted">{location}</p>}
          {isSuperhost && (
            <span className="mt-1 inline-flex items-center gap-1 rounded-pill bg-brand-light px-2 py-0.5 text-[11px] font-semibold text-brand">
              🏅 Superhost
            </span>
          )}
        </div>
      </div>

      {bio && <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{bio}</p>}

      <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink-muted">Stays</dt>
          <dd className="text-sm font-semibold text-ink">{listingCount ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink-muted">Response</dt>
          <dd className="text-sm font-semibold text-ink">
            {responseRate > 0 ? `${responseRate}%` : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink-muted">Hosting since</dt>
          <dd className="text-sm font-semibold text-ink">{since || '—'}</dd>
        </div>
      </dl>
    </Link>
  )
}