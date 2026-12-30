export const LONG_STAY_MIN_NIGHTS = 28

export function isLongStayListing(
  listingMinNights: number,
  calendarMinNights?: number | null
): boolean {
  return (
    listingMinNights >= LONG_STAY_MIN_NIGHTS ||
    (calendarMinNights ?? 0) >= LONG_STAY_MIN_NIGHTS
  )
}

export function stayFloorNights(
  listingMinNights: number,
  calendarMinNights?: number | null
): number {
  return Math.max(listingMinNights, calendarMinNights || 0)
}

export function effectiveMinNights(
  listingMinNights: number,
  calendarMinNights?: number | null
): number {
  return Math.max(listingMinNights, calendarMinNights || listingMinNights)
}

export function formatMinStaySummary(options: {
  listingMinNights: number
  calendarMinNights?: number | null
  calendarMaxNights?: number | null
  selectedMinNights?: number | null
}): { value: string; note?: string } {
  const { listingMinNights, calendarMinNights, calendarMaxNights, selectedMinNights } = options
  const floor = stayFloorNights(listingMinNights, calendarMinNights)

  if (selectedMinNights) {
    const nights = Math.max(floor, selectedMinNights)
    return { value: `${nights} night${nights === 1 ? '' : 's'}` }
  }

  if (isLongStayListing(listingMinNights, calendarMinNights)) {
    return { value: `${floor} nights` }
  }

  const lowest = calendarMinNights ?? listingMinNights
  const highest = calendarMaxNights ?? listingMinNights
  const displayed = Math.max(listingMinNights, lowest)

  if (lowest === listingMinNights && highest > lowest) {
    return {
      value: `${displayed} night${displayed === 1 ? '' : 's'}`,
      note: `Minimum stay starts at ${displayed} night${displayed === 1 ? '' : 's'}. Some dates need a longer stay.`,
    }
  }

  if (highest > lowest || lowest !== listingMinNights) {
    return {
      value: `${displayed} night${displayed === 1 ? '' : 's'}`,
      note: `Usually ${displayed} night${displayed === 1 ? '' : 's'}.`,
    }
  }

  return { value: `${displayed} night${displayed === 1 ? '' : 's'}` }
}
