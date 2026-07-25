# Staycation

![App Preview](https://imgix.cosmicjs.com/c507cf50-87c0-11f1-bf68-0b8fc7cf0b22-autopilot-photo-1531427186611-ecfd6d936c79-1784939743417.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An Airbnb-inspired vacation rental marketplace built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse curated stays, explore categories, meet hosts, and read guest reviews — all powered by your Cosmic content model.

## Features

- 🏠 **Listing catalog** with responsive card grid, guest-favorite badges, and aggregate star ratings
- 🔍 **Search & filter** stays by keyword, category, guest count, with price/rating sorting
- 🖼️ **Airbnb-style photo mosaic** with a full-screen lightbox gallery
- 🏷️ **Category rail & landing pages** with hero imagery and emoji icons
- 👤 **Host profiles** including Superhost badges, response rate, hosting-since date, and their listing portfolio
- ⭐ **Reviews** aggregated per listing plus a global reviews feed
- 📅 **Interactive reservation card** with nightly totals and service-fee breakdown
- 📱 **Fully responsive** design from mobile to ultrawide
- ⚡ **Server-side data fetching** — Cosmic keys never reach the browser
- 🔒 **Strict TypeScript** with pre-build type checking

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a6404279c05ffa1ada0083c&clone_repository=6a6406be9c05ffa1ada00955)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online marketplace with product listings, seller profiles, categories, and customer reviews.
>
> User instructions: An e-commerce marketplace with products, categories, and customer reviews
>
> IMPORTANT: The user provided reference URLs (https://www.airbnb.com). External web content from these URLs is included in this message. Use the actual titles, descriptions, and content found on those pages as the basis for demo objects. Do NOT generate generic placeholder content when real content is available from the crawled pages.
>
> The user is rebuilding an existing website and provided these design notes: Clone the airbnb website https://www.airbnb.com. Factor these preferences into the content structure."

### Code Generation Prompt

> "Build a Next.js application for an online business called "Staycation". The content is managed in Cosmic CMS with the following object types: categories, hosts, listings, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce marketplace with products, categories, and customer reviews
>
> The user provided reference URLs (https://www.airbnb.com). Use the design style, layout, and content structure from those pages as inspiration for the application.
>
> The user is rebuilding an existing website and wants these design improvements: Clone the airbnb website https://www.airbnb.com. Incorporate these preferences into the visual design, layout, and overall look and feel of the application."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router, React Server Components)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org) (strict mode)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) + [`@cosmicjs/sdk`](https://www.cosmicjs.com/docs)
- [imgix](https://www.cosmicjs.com/docs/api/media#imgix-image-optimization) for image optimization

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 20+)
- A Cosmic bucket containing the `categories`, `hosts`, `listings`, and `reviews` object types

### Installation

```bash
# Install dependencies
bun install

# Start the dev server
bun run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment Variables

These are set automatically when you clone the project through Cosmic. For local development add them to `.env.local`:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
// Fetch all listings with connected host + category resolved
const response = await cosmic.objects
  .find({ type: 'listings' })
  .props(['id', 'slug', 'title', 'type', 'metadata', 'created_at'])
  .depth(1)

const listings = response.objects
```

```typescript
// Fetch reviews for a single listing (query relationships by object id)
const response = await cosmic.objects
  .find({ type: 'reviews', 'metadata.listing': listingId })
  .props(['id', 'slug', 'title', 'type', 'metadata', 'created_at'])
  .depth(1)
```

```typescript
// Fetch one listing by slug
const response = await cosmic.objects
  .findOne({ type: 'listings', slug })
  .props(['id', 'slug', 'title', 'type', 'metadata', 'created_at'])
  .depth(1)

const listing = response.object
```

## Cosmic CMS Integration

| Object Type | Metafields Used | Where It Appears |
| --- | --- | --- |
| `listings` | `name`, `description`, `location`, `featured_image`, `photo_gallery`, `price_per_night`, `guests`, `bedrooms`, `bathrooms`, `amenities`, `guest_favorite`, `instant_book`, `category`, `host` | Homepage grids, `/listings`, `/listings/[slug]` |
| `categories` | `name`, `description`, `icon`, `hero_image` | Category rail, `/categories`, `/categories/[slug]` |
| `hosts` | `name`, `avatar`, `bio`, `location`, `superhost`, `response_rate`, `hosting_since` | `/hosts`, `/hosts/[slug]`, listing host spotlight |
| `reviews` | `listing`, `reviewer_name`, `reviewer_avatar`, `rating`, `review_text`, `stay_date` | Ratings on every card, listing review wall, `/reviews` |

All Cosmic requests happen in server components via `lib/cosmic.ts`, and object relationships are resolved using the `depth(1)` parameter. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (recommended)

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in **Project Settings → Environment Variables**
4. Deploy

### Netlify

1. Connect the repository in [Netlify](https://www.netlify.com)
2. Build command: `bun run build` — Publish directory: `.next`
3. Add the same three environment variables under **Site settings → Environment variables**
4. Deploy

<!-- README_END -->