interface StarRatingProps {
  rating?: number
  count?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  className?: string
}

export default function StarRating({
  rating,
  count,
  size = 'sm',
  showCount = true,
  className = '',
}: StarRatingProps) {
  if (rating === undefined || rating === null || rating <= 0) {
    return <span className={`text-xs text-ink-muted ${className}`}>New</span>
  }

  const textSize = size === 'lg' ? 'text-base' : size === 'md' ? 'text-sm' : 'text-xs'
  const iconSize = size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'

  return (
    <span className={`inline-flex items-center gap-1 font-medium text-ink ${textSize} ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className={`${iconSize} fill-ink`}>
        <path d="M15.1 1.6a1 1 0 0 1 1.8 0l3.7 8 8.8 1a1 1 0 0 1 .6 1.7l-6.5 6 1.7 8.7a1 1 0 0 1-1.5 1.1L16 23.6l-7.7 4.5a1 1 0 0 1-1.5-1.1l1.7-8.7-6.5-6A1 1 0 0 1 2.6 10.6l8.8-1z" />
      </svg>
      {rating.toFixed(2)}
      {showCount && count ? (
        <span className="font-normal text-ink-muted">({count})</span>
      ) : null}
    </span>
  )
}