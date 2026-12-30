import { NextRequest, NextResponse } from 'next/server'
import { getListingAvailability } from '@/lib/guesty/api'

interface RouteProps {
  params: Promise<{ listingId: string }>
}

export async function GET(request: NextRequest, { params }: RouteProps) {
  const { listingId } = await params
  const from = request.nextUrl.searchParams.get('from')
  const to = request.nextUrl.searchParams.get('to')

  if (!from || !to) {
    return NextResponse.json(
      { error: 'from and to dates are required' },
      { status: 400 }
    )
  }

  const days = await getListingAvailability(listingId, from, to)
  return NextResponse.json({
    days: days.map((day) => ({
      date: day.date,
      status: day.status,
      price: day.price,
      minNights: day.minNights,
    })),
  })
}
