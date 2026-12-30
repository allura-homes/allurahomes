import { NextRequest, NextResponse } from 'next/server'
import { getOpenApiQuote } from '@/lib/guesty/open-api-quotes'
import { getListingAvailability } from '@/lib/guesty/api'
import type { QuoteRequest } from '@/lib/guesty/booking-engine'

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
    const checkInDays = await getListingAvailability(listingId, checkIn, checkOut)
    const calendarMinNights = checkInDays.find((day) => day.date === checkIn)?.minNights
    if (typeof calendarMinNights === 'number' && nights < calendarMinNights) {
      return NextResponse.json(
        {
          error: 'These dates do not meet the minimum stay for this home.',
          message: `This home requires at least ${calendarMinNights} nights.`,
        },
        { status: 400 }
      )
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
