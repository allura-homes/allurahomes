import { getGuestyAccessToken } from './api'
import type { Quote, QuoteLineItem, QuoteRequest } from './booking-engine'

const GUESTY_API_URL = 'https://open-api.guesty.com/v1'

interface GuestyQuoteInvoiceItem {
  title: string
  amount: number
  type?: string
  normalType?: string
}

interface GuestyQuoteResponse {
  _id: string
  expiresAt: string
  rates?: {
    ratePlans?: Array<{
      quoteId?: string
      days?: Array<{ date: string; minNights?: number }>
      ratePlan?: { _id?: string }
      money?: {
        money?: {
          invoiceItems?: GuestyQuoteInvoiceItem[]
          subTotalPrice?: number
          totalTaxes?: number
          fareAccommodation?: number
          fareCleaning?: number
          currency?: string
        }
      }
    }>
  }
}

function lineItemType(item: GuestyQuoteInvoiceItem): QuoteLineItem['type'] {
  const normal = (item.normalType || '').toUpperCase()
  const type = (item.type || '').toUpperCase()
  if (normal === 'AF' || type === 'ACCOMMODATION_FARE') return 'nightly'
  if (normal === 'CF' || type === 'CLEANING_FEE') return 'cleaning'
  if (type === 'TAX' || item.title.toLowerCase().includes('tax')) return 'tax'
  if (item.amount < 0) return 'discount'
  return 'fee'
}

export async function getOpenApiQuote(request: QuoteRequest): Promise<Quote> {
  const token = await getGuestyAccessToken()
  const url = new URL(`${GUESTY_API_URL}/quotes`)
  url.searchParams.set('applyGuestFacingMerges', 'true')

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      listingId: request.listingId,
      checkInDateLocalized: request.checkIn,
      checkOutDateLocalized: request.checkOut,
      guestsCount: request.guests,
      source: 'website',
      ignoreTerms: false,
      ignoreCalendar: false,
      ignoreBlocks: false,
    }),
    cache: 'no-store',
  })

  const payload = await res.json().catch(() => null)

  if (!res.ok) {
    const message =
      payload?.error?.message ||
      payload?.message ||
      `Guesty quote failed: ${res.status}`
    throw new Error(message)
  }

  const data = payload as GuestyQuoteResponse
  const ratePlan = data.rates?.ratePlans?.[0]
  const money = ratePlan?.money?.money
  if (!money) {
    throw new Error('Guesty quote did not return pricing')
  }

  const invoiceItems = money.invoiceItems || []
  const currency = money.currency || 'USD'
  const lineItems: QuoteLineItem[] = invoiceItems.map((item) => ({
    type: lineItemType(item),
    name: item.title,
    amount: item.amount,
    currency,
  }))

  const nights = ratePlan?.days?.length || 0
  const subtotal = money.subTotalPrice ?? 0
  const taxes = money.totalTaxes ?? 0

  return {
    quoteId: data._id,
    listingId: request.listingId,
    ratePlanId: ratePlan?.ratePlan?._id || request.ratePlanId || 'default-rate-plan',
    checkIn: request.checkIn,
    checkOut: request.checkOut,
    guests: request.guests,
    nights,
    lineItems,
    subtotal,
    taxes,
    total: Math.round((subtotal + taxes) * 100) / 100,
    currency,
    expiresAt: data.expiresAt,
  }
}
