export function calendarMinNightsForDate(
  calendarMinNights: number | null | undefined,
  listingMinNights: number
): number {
  return typeof calendarMinNights === 'number' ? calendarMinNights : listingMinNights
}

export function formatMinStaySummary(options: {
  listingMinNights: number
  calendarMinNights?: number | null
  calendarMaxNights?: number | null
  selectedMinNights?: number | null
}): { value: string; note?: string } {
  const { listingMinNights, calendarMinNights, calendarMaxNights, selectedMinNights } = options

  if (selectedMinNights) {
    return { value: `${selectedMinNights} night${selectedMinNights === 1 ? '' : 's'}` }
  }

  const listingDefault = listingMinNights
  const lowest = calendarMinNights ?? listingMinNights
  const highest = calendarMaxNights ?? listingMinNights

  if (lowest < listingDefault) {
    return {
      value: `${listingDefault} night${listingDefault === 1 ? '' : 's'}`,
      note: `Usually ${listingDefault} night${listingDefault === 1 ? '' : 's'}. Some dates allow shorter stays.`,
    }
  }

  if (lowest === listingDefault) {
    return {
      value: `${listingDefault} night${listingDefault === 1 ? '' : 's'}`,
      note: `Minimum stay starts at ${listingDefault} night${listingDefault === 1 ? '' : 's'}. Some dates need a longer stay.`,
    }
  }

  return {
    value: `${lowest} night${lowest === 1 ? '' : 's'}`,
    note:
      highest > lowest
        ? `Minimum stay starts at ${lowest} night${lowest === 1 ? '' : 's'}. Some dates need a longer stay.`
        : undefined,
  }
}
