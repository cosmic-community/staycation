export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  type: string;
  created_at?: string;
  modified_at?: string;
  metadata: Record<string, any>;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    icon?: string;
    hero_image?: CosmicImage;
  };
}

export interface Host extends CosmicObject {
  type: 'hosts';
  metadata: {
    name?: string;
    avatar?: CosmicImage;
    bio?: string;
    location?: string;
    superhost?: boolean;
    response_rate?: number | string;
    hosting_since?: string;
  };
}

export interface Listing extends CosmicObject {
  type: 'listings';
  metadata: {
    name?: string;
    description?: string;
    location?: string;
    featured_image?: CosmicImage;
    photo_gallery?: CosmicImage[];
    price_per_night?: number | string;
    guests?: number | string;
    bedrooms?: number | string;
    bathrooms?: number | string;
    amenities?: string[] | string;
    guest_favorite?: boolean;
    instant_book?: boolean;
    category?: Category | string;
    host?: Host | string;
  };
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    listing?: Listing | string;
    reviewer_name?: string;
    reviewer_avatar?: CosmicImage;
    rating?: number | string;
    review_text?: string;
    stay_date?: string;
  };
}

export interface RatingSummary {
  average: number;
  count: number;
}

export type RatingMap = Record<string, RatingSummary>;

export interface ListingFilters {
  q?: string;
  guests?: string;
  category?: string;
  sort?: string;
}