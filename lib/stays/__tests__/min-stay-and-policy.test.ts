import { describe, expect, it } from 'vitest'
import { formatGuestyCancellationPolicy, UNREADABLE_CANCELLATION_POLICY } from '../cancellation-policy'
import { isPublicGuestRating } from '../guest-reviews'
import { calendarMinNightsForDate, formatMinStaySummary } from '../min-stay'

describe('formatGuestyCancellationPolicy', () => {
  it('renders a semi-moderate policy with a full fee', () => {
    expect(formatGuestyCancellationPolicy('semi_moderate', 100)).toBe(
      'Free cancellation until 5 days before arrival. After that, no refund is issued.'
    )
  })

  it('uses the neutral line when the policy cannot be read', () => {
    expect(formatGuestyCancellationPolicy(null, null)).toBe(UNREADABLE_CANCELLATION_POLICY)
  })
})

describe('public guest ratings', () => {
  it('publishes a rating only at 4.5 or higher with at least 5 reviews', () => {
    expect(isPublicGuestRating({ rating: 4.8, count: 20 })).toBe(true)
    expect(isPublicGuestRating({ rating: 4.5, count: 5 })).toBe(true)
    expect(isPublicGuestRating({ rating: 4.48, count: 25 })).toBe(false)
    expect(isPublicGuestRating({ rating: 4.67, count: 3 })).toBe(false)
    expect(isPublicGuestRating({ rating: 5, count: 1 })).toBe(false)
  })
})

describe('min stay rules', () => {
  it('uses the calendar minimum for the selected check-in date', () => {
    expect(calendarMinNightsForDate(4, 31)).toBe(4)
    expect(calendarMinNightsForDate(undefined, 31)).toBe(31)
  })

  it('uses starts-at copy when the listing default is the 12-month low', () => {
    expect(
      formatMinStaySummary({ listingMinNights: 2, calendarMinNights: 2, calendarMaxNights: 4 })
    ).toEqual({
      value: '2 nights',
      note: 'Minimum stay starts at 2 nights. Some dates need a longer stay.',
    })
  })

  it('uses usually copy when the calendar goes below the listing default', () => {
    expect(
      formatMinStaySummary({ listingMinNights: 31, calendarMinNights: 4, calendarMaxNights: 31 })
    ).toEqual({
      value: '31 nights',
      note: 'Usually 31 nights. Some dates allow shorter stays.',
    })
  })

  it('shows the selected date minimum after dates are picked', () => {
    expect(
      formatMinStaySummary({
        listingMinNights: 31,
        calendarMinNights: 4,
        calendarMaxNights: 31,
        selectedMinNights: 4,
      })
    ).toEqual({ value: '4 nights' })
  })
})
