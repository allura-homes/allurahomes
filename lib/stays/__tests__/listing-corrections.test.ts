import { describe, expect, it } from 'vitest'
import { applyListingCorrections } from '../listing-corrections'
import type { Property } from '@/lib/guesty/types'

function sampleProperty(overrides: Partial<Property> = {}): Property {
  return {
    id: '1',
    slug: 'allura-pacific-beach',
    title: 'Sample',
    nickname: 'Allura Pacific Beach',
    propertyType: 'Apartment',
    location: {
      full: 'San Diego',
      city: 'San Diego',
      state: 'California',
      lat: 0,
      lng: 0,
    },
    guests: 3,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    images: [],
    amenities: ['Beach', 'Beach Front', 'Wifi'],
    description: {
      summary: 'Summary',
      neighborhood: 'Located in North Mission Beach, this apartment is close to the ocean.',
    },
    pricing: { basePrice: 200, currency: 'USD', cleaningFee: 150 },
    minNights: 2,
    ...overrides,
  }
}

describe('applyListingCorrections', () => {
  it('sets Pacific Beach neighborhood and removes Beach Front', () => {
    const corrected = applyListingCorrections(sampleProperty())
    expect(corrected.description.neighborhood).toContain('Pacific Beach')
    expect(corrected.description.neighborhood).not.toContain('North Mission Beach')
    expect(corrected.amenities).toEqual(['Beach', 'Wifi'])
  })

  it('leaves other homes unchanged', () => {
    const original = sampleProperty({
      slug: 'allura-bayside-3',
      amenities: ['Beach Front'],
      description: {
        summary: 'Summary',
        neighborhood: 'Located in North Mission Beach.',
      },
    })
    expect(applyListingCorrections(original)).toEqual(original)
  })
})
