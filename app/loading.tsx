export default function Loading() {
  const placeholders = [0, 1, 2, 3, 4, 5, 6, 7]

  return (
    <div className="shell py-12">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-shell" />
      <div className="mt-4 h-4 w-80 animate-pulse rounded bg-shell" />
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {placeholders.map((item) => (
          <div key={item} className="space-y-3">
            <div className="aspect-[4/3] w-full animate-pulse rounded-xl2 bg-shell" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-shell" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-shell" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-shell" />
          </div>
        ))}
      </div>
    </div>
  )
}