/**
 * Guest booking destinations.
 *
 * Flip USE_GUESTY_BOOKING_ENGINE to false to restore the previous Wander
 * booking CTAs and on-site /stays checkout. book.allurahomes.com stays live
 * either way; this flag only controls which URLs the site promotes.
 */
export const USE_GUESTY_BOOKING_ENGINE = true

export const GUESTY_BOOKING_BASE_URL = 'https://reservations.allurahomes.com'
export const LEGACY_GUEST_BOOKING_HREF = 'https://book.allurahomes.com'

const LEGACY_FEATURED_PROPERTY_HREFS = {
  southPark: 'https://book.allurahomes.com/property/710907395953394820',
  champagne: 'https://book.allurahomes.com/property/710286979736011811',
  desertPrincess: 'https://book.allurahomes.com/property/710224691280740793',
} as const

/** Guesty listing IDs verified against live /stays pages and Conduit PMS IDs. */
export const GUESTY_LISTING_IDS = {
  champagne: '66be7fe21ac07c0010d93fb5',
  encantado: '66d8dee42d9158000f75f3cb',
  southPark: '6a334fafa5dfa10014d7d112',
  diamond: '6b09e53112fcd900149b2bb9',
  sdsu: '69d591304ce99a0013f86472',
  palmSprings: '6903cc597540af001069252f',
  ironwood2: '69000ea5177cda0013d08f27',
  pacificBeach: '69e7fd1b2fc847001c3e8d2a',
  bayside3: '69c9484fff20230012591e82',
  desertPrincess: '690ce6fb01e354001335beb4',
} as const

export function getGuestBookingHref(): string {
  return USE_GUESTY_BOOKING_ENGINE
    ? `${GUESTY_BOOKING_BASE_URL}/`
    : LEGACY_GUEST_BOOKING_HREF
}

export function getGuestyPropertyHref(
  listingId: string,
  options?: {
    checkIn?: string | null
    checkOut?: string | null
    guests?: number | null
  }
): string {
  const url = new URL(`${GUESTY_BOOKING_BASE_URL}/en/properties/${listingId}`)
  if (options?.guests) url.searchParams.set('minOccupancy', String(options.guests))
  if (options?.checkIn) url.searchParams.set('checkIn', options.checkIn)
  if (options?.checkOut) url.searchParams.set('checkOut', options.checkOut)
  return url.toString()
}

export function getGuestBookingPropertyHref(
  listingId?: string | null,
  options?: {
    checkIn?: string | null
    checkOut?: string | null
    guests?: number | null
  }
): string {
  if (!USE_GUESTY_BOOKING_ENGINE) {
    return LEGACY_GUEST_BOOKING_HREF
  }

  if (!listingId) {
    return getGuestBookingHref()
  }

  return getGuestyPropertyHref(listingId, options)
}

export function getFeaturedPropertyBookingHref(
  home: keyof typeof LEGACY_FEATURED_PROPERTY_HREFS
): string {
  if (!USE_GUESTY_BOOKING_ENGINE) {
    return LEGACY_FEATURED_PROPERTY_HREFS[home]
  }

  const listingId =
    home === 'southPark'
      ? GUESTY_LISTING_IDS.southPark
      : home === 'champagne'
        ? GUESTY_LISTING_IDS.champagne
        : GUESTY_LISTING_IDS.desertPrincess

  return getGuestBookingPropertyHref(listingId)
}

export function getGuestyCitySearchHref(city: string): string {
  return `${GUESTY_BOOKING_BASE_URL}/en/properties?city=${encodeURIComponent(city)}&country=United+States&minOccupancy=1`
}

export function getGuestBookingCityHref(city: string): string {
  if (!USE_GUESTY_BOOKING_ENGINE) {
    if (['French Valley', 'Los Angeles', 'Palm Springs'].includes(city)) {
      return `${LEGACY_GUEST_BOOKING_HREF}/s`
    }
    return `${LEGACY_GUEST_BOOKING_HREF}/s?${new URLSearchParams({
      city,
      state: 'California',
      country: 'US',
    })}`
  }

  return getGuestyCitySearchHref(city)
}
