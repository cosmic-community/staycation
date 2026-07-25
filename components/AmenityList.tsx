interface AmenityListProps {
  amenities: string[]
}

const AMENITY_ICONS: Record<string, string> = {
  wifi: '📶',
  kitchen: '🍳',
  pool: '🏊',
  'hot tub': '🛁',
  parking: '🅿️',
  'free parking': '🅿️',
  'air conditioning': '❄️',
  ac: '❄️',
  heating: '🔥',
  washer: '🧺',
  dryer: '🌀',
  tv: '📺',
  workspace: '💻',
  'dedicated workspace': '💻',
  gym: '🏋️',
  'beach access': '🏖️',
  fireplace: '🪵',
  bbq: '🍖',
  'bbq grill': '🍖',
  patio: '🌿',
  'pets allowed': '🐾',
  'ev charger': '🔌',
  'lake access': '🚤',
  'ski-in/ski-out': '🎿',
  breakfast: '🥐',
  'self check-in': '🔑',
  'smoke alarm': '🚨',
  'first aid kit': '🩹',
}

export default function AmenityList({ amenities }: AmenityListProps) {
  if (!amenities || amenities.length === 0) {
    return <p className="text-sm text-ink-muted">Amenity details coming soon.</p>
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {amenities.map((amenity, index) => {
        const key = amenity.toLowerCase().trim()
        const icon = AMENITY_ICONS[key] || '✨'
        return (
          <li key={`${key}-${index}`} className="flex items-center gap-3 text-sm text-ink-soft">
            <span className="text-lg" aria-hidden="true">
              {icon}
            </span>
            <span>{amenity}</span>
          </li>
        )
      })}
    </ul>
  )
}