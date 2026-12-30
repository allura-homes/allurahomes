import type { Property } from '@/lib/guesty/types'

const PACIFIC_BEACH_SLUG = 'allura-pacific-beach'

export function applyListingCorrections(property: Property): Property {
  if (property.slug !== PACIFIC_BEACH_SLUG) {
    return property
  }

  const neighborhood = property.description.neighborhood?.replace(
    /North Mission Beach/g,
    'Pacific Beach'
  )

  return {
    ...property,
    amenities: property.amenities.filter((amenity) => amenity !== 'Beach Front'),
    description: {
      ...property.description,
      neighborhood,
    },
  }
}
