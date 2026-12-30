export const LONG_STAY_MIN_NIGHTS = 28

export function isLongStayListing(listingMinNights: number): boolean {
  return listingMinNights >= LONG_STAY_MIN_NIGHTS
}

export function effectiveMinNights(
  listingMinNights: number,
  calendarMinNights?: number | null
): number {
  if (isLongStayListing(listingMinNights)) {
    return Math.max(listingMinNights, calendarMinNights || 0)
  }
  return Math.max(listingMinNights, calendarMinNights || listingMinNights)
}

export function formatMinStaySummary(options: {
  listingMinNights: number
  calendarMinNights?: number | null
  calendarMaxNights?: number | null
  selectedMinNights?: number | null
}): { value: string; note?: string } {
  const { listingMinNights, calendarMinNights, calendarMaxNights, selectedMinNights } = options

  if (selectedMinNights) {
    const nights = isLongStayListing(listingMinNights)
      ? Math.max(listingMinNights, selectedMinNights)
      : selectedMinNights
    return { value: `${nights} night${nights === 1 ? '' : 's'}` }
  }

  if (isLongStayListing(listingMinNights)) {
    return { value: `${listingMinNights} nights` }
  }

  const lowest = calendarMinNights ?? listingMinNights
  const highest = calendarMaxNights ?? listingMinNights

  if (lowest === listingMinNights && highest > lowest) {
    return {
      value: `${lowest} night${lowest === 1 ? '' : 's'}`,
      note: `Minimum stay starts at ${lowest} night${lowest === 1 ? '' : 's'}. Some dates need a longer stay.`,
    }
  }

  if (highest > lowest || lowest !== listingMinNights) {
    return {
      value: `${listingMinNights} night${listingMinNights === 1 ? '' : 's'}`,
      note: `Usually ${listingMinNights} night${listingMinNights === 1 ? '' : 's'}.`,
    }
  }

  return { value: `${listingMinNights} night${listingMinNights === 1 ? '' : 's'}` }
}
