export interface GuestReviewSummary {
  rating: number
  count: number
  bestRating: number
  sourceLabel: string
  sourceUrl: string
}

export const MIN_PUBLIC_RATING = 4.5
export const MIN_PUBLIC_REVIEW_COUNT = 5

export function isPublicGuestRating(
  summary?: Pick<GuestReviewSummary, 'rating' | 'count'> | null
): boolean {
  return Boolean(
    summary &&
      summary.rating >= MIN_PUBLIC_RATING &&
      summary.count >= MIN_PUBLIC_REVIEW_COUNT
  )
}
