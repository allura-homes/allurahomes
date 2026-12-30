import { getGuestyAccessToken } from './api'
import { isPublicGuestRating, type GuestReviewSummary } from '@/lib/stays/guest-reviews'

const GUESTY_API_URL = 'https://open-api.guesty.com/v1'
const PAGE_SIZE = 100

interface GuestyReview {
  listingId?: string
  channelId?: string
  rawReview?: {
    reviewer_role?: string
    submitted?: boolean
    hidden?: boolean
    overall_rating?: number
    status?: string
    starRatingOverall?: string | number
    scoring?: { review_score?: number }
  }
}

function scoreOnFivePointScale(review: GuestyReview): number | null {
  const raw = review.rawReview || {}
  const channel = review.channelId

  if (channel === 'airbnb2') {
    if (raw.reviewer_role && raw.reviewer_role !== 'guest') return null
    if (raw.submitted === false || raw.hidden === true) return null
    if (typeof raw.overall_rating !== 'number') return null
    return raw.overall_rating
  }

  if (channel === 'homeaway2') {
    if (raw.status && !['APPROVED', 'PUBLISHED'].includes(raw.status)) return null
    if (raw.starRatingOverall == null) return null
    const score = Number(raw.starRatingOverall)
    return Number.isFinite(score) ? score : null
  }

  if (channel === 'bookingCom') {
    const score = raw.scoring?.review_score
    if (typeof score !== 'number') return null
    return score / 2
  }

  return null
}

async function fetchReviewPage(skip: number): Promise<GuestyReview[]> {
  const token = await getGuestyAccessToken()
  const url = new URL(`${GUESTY_API_URL}/reviews`)
  url.searchParams.set('limit', String(PAGE_SIZE))
  url.searchParams.set('skip', String(skip))
  url.searchParams.set('includeCustomChannels', 'true')

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    next: { revalidate: 86400 },
  })

  if (!res.ok) {
    console.error('[Guesty] Reviews fetch failed:', res.status)
    return []
  }

  const data = await res.json()
  return Array.isArray(data?.data) ? data.data : []
}

export async function getListingReviewSummary(
  listingId: string
): Promise<GuestReviewSummary | undefined> {
  const scores: number[] = []
  let skip = 0

  while (skip < 3000) {
    const page = await fetchReviewPage(skip)
    for (const review of page) {
      if (review.listingId !== listingId) continue
      const score = scoreOnFivePointScale(review)
      if (score == null) continue
      scores.push(score)
    }
    if (page.length < PAGE_SIZE) break
    skip += PAGE_SIZE
  }

  if (!scores.length) return undefined

  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length
  const summary = {
    rating: Math.round(average * 100) / 100,
    count: scores.length,
    bestRating: 5,
    sourceLabel: 'Guesty guest reviews',
    sourceUrl: 'https://open-api.guesty.com/v1/reviews',
  }
  return isPublicGuestRating(summary) ? summary : undefined
}
