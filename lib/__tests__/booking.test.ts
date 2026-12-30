import { describe, expect, it } from 'vitest'
import {
  GUESTY_LISTING_IDS,
  getFeaturedPropertyBookingHref,
  getGuestBookingCityHref,
  getGuestBookingHref,
  getGuestBookingPropertyHref,
} from '../booking'

describe('guest booking URLs', () => {
  it('sends generic booking CTAs to the Guesty engine', () => {
    expect(getGuestBookingHref()).toBe('https://reservations.allurahomes.com/')
  })

  it('sends home-specific links to the Guesty listing page', () => {
    expect(getGuestBookingPropertyHref(GUESTY_LISTING_IDS.southPark)).toBe(
      'https://reservations.allurahomes.com/en/properties/6a334fafa5dfa10014d7d112'
    )
    expect(getFeaturedPropertyBookingHref('southPark')).toBe(
      'https://reservations.allurahomes.com/en/properties/6a334fafa5dfa10014d7d112'
    )
    expect(getFeaturedPropertyBookingHref('champagne')).toBe(
      'https://reservations.allurahomes.com/en/properties/66be7fe21ac07c0010d93fb5'
    )
    expect(getFeaturedPropertyBookingHref('desertPrincess')).toBe(
      'https://reservations.allurahomes.com/en/properties/690ce6fb01e354001335beb4'
    )
  })

  it('falls back to the generic engine URL when a listing ID is missing', () => {
    expect(getGuestBookingPropertyHref(null)).toBe(
      'https://reservations.allurahomes.com/'
    )
  })

  it('sends city links to the Guesty city search', () => {
    expect(getGuestBookingCityHref('San Diego')).toBe(
      'https://reservations.allurahomes.com/en/properties?city=San%20Diego&country=United+States&minOccupancy=1'
    )
  })
})
