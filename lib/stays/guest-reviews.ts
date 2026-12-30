export interface GuestReviewSummary {
  rating: number
  count: number
  bestRating: number
  sourceLabel: string
  sourceUrl: string
}

// Verified on book.allurahomes.com on 2026-12-30.
// Displayed scores are on a 5-point scale. Schema on that site uses a 10-point scale.
export const BOOKING_SITE_PORTFOLIO_REVIEWS: GuestReviewSummary = {
  rating: 4.87,
  count: 109,
  bestRating: 5,
  sourceLabel: 'Allura Homes booking site',
  sourceUrl: 'https://book.allurahomes.com',
}

export const HOME_REVIEWS_BY_SLUG: Record<string, GuestReviewSummary> = {
  'allura-champagne': {
    rating: 4.96,
    count: 24,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710286979736011811/wine-country-pool-spa-game-room-fire-pit-bbq',
  },
  'allura-encantado': {
    rating: 5.0,
    count: 5,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224737225146864/private-temecula-getaway-walk-to-wineries',
  },
  'allura-bayside-2': {
    rating: 4.6,
    count: 15,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224704568296520/new-top-floor-bayview-apt-steps-to-bay-boardwalk',
  },
  'allura-bayside-1': {
    rating: 4.84,
    count: 12,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224675728263463/new-modern-with-parking-steps-to-bay-boardwalk',
  },
  'allura-palm-springs': {
    rating: 5.0,
    count: 1,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224780262900684/allura-palm-springs-resort-condo-with-pools-tennis',
  },
  'allura-oakland': {
    rating: 5.0,
    count: 1,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224720502457823/allura-oakland-your-private-sanctuary-in-the-city',
  },
  'napa-cork-cottage': {
    rating: 5.0,
    count: 9,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224719420328371/stylish-retreat-grand-private-yard-fire-pit-ac',
  },
  'allura-pacific-beach': {
    rating: 4.79,
    count: 14,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224732028406695/new-modern-1br-patio-apartment-3-blocks-to-ocean',
  },
  'allura-del-mar': {
    rating: 4.88,
    count: 8,
    bestRating: 5,
    sourceLabel: 'Allura Homes booking site',
    sourceUrl:
      'https://book.allurahomes.com/property/710224734368827913/allura-del-mar-heights-pet-friendly-5br-retreat',
  },
}

export function getHomeReviews(slug: string): GuestReviewSummary | undefined {
  return HOME_REVIEWS_BY_SLUG[slug]
}

