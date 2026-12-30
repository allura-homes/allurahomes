import { NextRequest, NextResponse } from 'next/server'
import { getOpenApiQuote } from '@/lib/guesty/open-api-quotes'
import { getListingAvailability, getListingById } from '@/lib/guesty/api'
import type { QuoteRequest } from '@/lib/guesty/booking-engine'
import { isLongStayListing, stayFloorNights } from '@/lib/stays/min-stay'

/**
 * POST /api/guesty/quotes
 * Get a real-time price quote from the Guesty Open API.
 * This is the same Guesty pricing used by reservations.allurahomes.com.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { listingId, checkIn, checkOut, guests } = body
    if (!listingId || !checkIn || !checkOut || !guests) {
      return NextResponse.json(
        {
          error: 'Missing required fields',
          required: ['listingId', 'checkIn', 'checkOut', 'guests'],
        },
        { status: 400 }
      )
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(checkIn) || !dateRegex.test(checkOut)) {
      return NextResponse.json(
        { error: 'Invalid date format. Use YYYY-MM-DD' },
        { status: 400 }
      )
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { error: 'Check-out date must be after check-in date' },
        { status: 400 }
      )
    }

    if (!process.env.GUESTY_CLIENT_ID || !process.env.GUESTY_CLIENT_SECRET) {
      return NextResponse.json(
        {
          error: 'Live pricing is unavailable',
          message:
            'Guesty credentials are not configured, so an all-in total cannot be calculated.',
        },
        { status: 503 }
      )
    }

    const nights = Math.round(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
    )
    const listing = await getListingById(listingId)
    if (listing) {
      const fromDate = new Date()
      const toDate = new Date()
      toDate.setFullYear(toDate.getFullYear() + 1)
      const calendarDays = await getListingAvailability(
        listingId,
        fromDate.toISOString().slice(0, 10),
        toDate.toISOString().slice(0, 10)
      )
      const calendarMins = calendarDays
        .map((day) => day.minNights)
        .filter((value): value is number => typeof value === 'number')
      const calendarMinNights = calendarMins.length ? Math.min(...calendarMins) : null
      const floor = stayFloorNights(listing.minNights, calendarMinNights)
      if (isLongStayListing(listing.minNights, calendarMinNights) && nights < floor) {
        return NextResponse.json(
          {
            error: 'These dates do not meet the minimum stay for this home.',
            message: `This home requires at least ${floor} nights.`,
          },
          { status: 400 }
        )
      }
    }

    const quoteRequest: QuoteRequest = {
      listingId,
      checkIn,
      checkOut,
      guests: Number(guests),
      ratePlanId: body.ratePlanId,
    }

    const quote = await getOpenApiQuote(quoteRequest)
    return NextResponse.json({ quote })
  } catch (error) {
    console.error('[Quote API] Error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    const isMinStay = /minNights|maxNights|terms not applicable/i.test(message)
    return NextResponse.json(
      {
        error: isMinStay
          ? 'These dates do not meet the minimum stay for this home.'
          : 'Failed to get quote',
        message,
      },
      { status: isMinStay ? 400 : 500 }
    )
  }
}
