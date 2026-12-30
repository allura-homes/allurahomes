import { describe, expect, it } from 'vitest'
import { formatGuestyCancellationPolicy, UNREADABLE_CANCELLATION_POLICY } from '../cancellation-policy'
import { effectiveMinNights, formatMinStaySummary } from '../min-stay'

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

describe('min stay rules', () => {
  it('never lets a long-stay home fall below the listing floor', () => {
    expect(effectiveMinNights(31, 4)).toBe(31)
    expect(formatMinStaySummary({ listingMinNights: 31, calendarMinNights: 4, calendarMaxNights: 31 })).toEqual({
      value: '31 nights',
    })
  })

  it('uses starts-at copy only when the listing default is the 12-month low', () => {
    expect(
      formatMinStaySummary({ listingMinNights: 2, calendarMinNights: 2, calendarMaxNights: 4 }).note
    ).toBe('Minimum stay starts at 2 nights. Some dates need a longer stay.')
  })

  it('keeps usually copy when the calendar goes below the listing default', () => {
    expect(
      formatMinStaySummary({ listingMinNights: 3, calendarMinNights: 2, calendarMaxNights: 5 }).note
    ).toBe('Usually 3 nights.')
  })

  it('treats a 12-month calendar floor of 28 or more as a long stay', () => {
    expect(
      formatMinStaySummary({ listingMinNights: 6, calendarMinNights: 30, calendarMaxNights: 30 })
    ).toEqual({ value: '30 nights' })
    expect(effectiveMinNights(6, 30)).toBe(30)
  })
})
