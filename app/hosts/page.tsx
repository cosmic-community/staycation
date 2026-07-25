import type { Metadata } from 'next'
import { getHosts, getListings, relatedObject } from '@/lib/cosmic'
import HostCard from '@/components/HostCard'
import type { Host } from '@/types'

export const metadata: Metadata = {
  title: 'Hosts · Staycation',
  description: 'Meet the Superhosts and local experts behind every Staycation home.',
}

export default async function HostsPage() {
  const [hosts, listings] = await Promise.all([getHosts(), getListings()])

  const counts: Record<string, number> = {}
  for (const listing of listings) {
    const host = relatedObject<Host>(listing.metadata?.host)
    if (!host) continue
    counts[host.id] = (counts[host.id] ?? 0) + 1
  }

  const superhosts = hosts.filter((host) => Boolean(host.metadata?.superhost))

  return (
    <div className="shell py-10">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Meet our hosts
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          {hosts.length} hosts · {superhosts.length} Superhosts. They live where you&apos;re headed
          and know exactly what makes a stay unforgettable.
        </p>
      </header>

      {hosts.length === 0 ? (
        <div className="mt-10 rounded-xl2 border border-line bg-shell px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">No hosts yet</p>
          <p className="mt-2 text-sm text-ink-muted">
            Add hosts in Cosmic and their profiles will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hosts.map((host) => (
            <HostCard key={host.id} host={host} listingCount={counts[host.id] ?? 0} />
          ))}
        </div>
      )}
    </div>
  )
}