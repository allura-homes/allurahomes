'use client'

import { useState, useEffect, useMemo } from 'react'
import { Calendar, Users, Loader2, ChevronDown, ChevronUp, AlertCircle, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AvailabilityCalendar } from './availability-calendar'
import { CheckoutModal } from './checkout-modal'
import type { Property } from '@/lib/guesty/types'
import type { Quote } from '@/lib/guesty/booking-engine'
import { trackBeginCheckout } from '@/lib/analytics/gtm'
import { useRouter } from 'next/navigation'
import { DIRECT_BOOKING_CANCELLATION_POLICY } from '@/lib/stays/cancellation-policy'
import { BOOKING_SITE_PORTFOLIO_REVIEWS } from '@/lib/stays/guest-reviews'
import { PRIMARY_PHONE_E164 } from '@/lib/site-config'

interface BookingWidgetProps {
  property: Property
}

interface AvailabilityDay {
  date: string
  status: string
  price?: number
  minNights?: number
}

function formatMoney(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
}

function taxAppliesToLabel(appliedOnFees?: string[]): string {
  if (!appliedOnFees?.length) return 'the stay'
  const labels = appliedOnFees.map((fee) => {
    if (fee === 'AF') return 'nightly rate'
    if (fee === 'CF') return 'cleaning fee'
    return fee
  })
  if (labels.length === 1) return labels[0]
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`
}

export function BookingWidget({ property }: BookingWidgetProps) {
  const router = useRouter()
  const [checkIn, setCheckIn] = useState<string | null>(null)
  const [checkOut, setCheckOut] = useState<string | null>(null)
  const [guests, setGuests] = useState(2)
  const [showCalendar, setShowCalendar] = useState(true)
  const [availabilityDays, setAvailabilityDays] = useState<AvailabilityDay[]>([])

  const [quote, setQuote] = useState<Quote | null>(null)
  const [loadingQuote, setLoadingQuote] = useState(false)
  const [quoteError, setQuoteError] = useState<string | null>(null)

  const [showCheckout, setShowCheckout] = useState(false)

  const selectedMinNights = useMemo(() => {
    if (!checkIn) return property.minNights
    const day = availabilityDays.find((item) => item.date === checkIn)
    return day?.minNights || property.minNights
  }, [availabilityDays, checkIn, property.minNights])

  const calendarMinNights = useMemo(() => {
    const values = availabilityDays
      .map((day) => day.minNights)
      .filter((value): value is number => typeof value === 'number')
    if (!values.length) return { min: property.minNights, max: property.minNights }
    return { min: Math.min(...values), max: Math.max(...values) }
  }, [availabilityDays, property.minNights])

  useEffect(() => {
    if (!checkIn || !checkOut) {
      setQuote(null)
      setQuoteError(null)
      return
    }

    const fetchQuote = async () => {
      setLoadingQuote(true)
      setQuoteError(null)

      try {
        const res = await fetch('/api/guesty/quotes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            listingId: property.id,
            checkIn,
            checkOut,
            guests,
          }),
        })

        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.error || data.message || 'Failed to get quote')
        }

        setQuote(data.quote)
      } catch (error) {
        console.error('Quote error:', error)
        setQuoteError(
          error instanceof Error
            ? error.message
            : 'Unable to get quote. Please try different dates.'
        )
        setQuote(null)
      } finally {
        setLoadingQuote(false)
      }
    }

    fetchQuote()
  }, [checkIn, checkOut, guests, property.id])

  const canBook = checkIn && checkOut && quote && !loadingQuote

  const handleBookNow = () => {
    if (!canBook) return

    trackBeginCheckout(
      property.id,
      property.title,
      property.location.city,
      property.bedrooms,
      quote.total,
      quote.nights,
      quote.currency
    )

    setShowCheckout(true)
  }

  const handleCheckoutComplete = (
    reservationId: string,
    confirmationCode: string,
    guestEmail: string
  ) => {
    setShowCheckout(false)

    const params = new URLSearchParams({
      reservationId,
      confirmationCode,
      listingId: property.id,
      listingTitle: property.title,
      listingCity: property.location.city,
      bedrooms: String(property.bedrooms),
      checkIn: quote!.checkIn,
      checkOut: quote!.checkOut,
      guests: String(quote!.guests),
      nights: String(quote!.nights),
      total: String(quote!.total),
      currency: quote!.currency,
      guestEmail,
    })

    router.push(`/stays/${property.slug}/confirmation?${params}`)
  }

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Select date'
    const date = new Date(dateStr + 'T12:00:00')
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const homeReviews = property.reviews

  return (
    <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-xl">
      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-muted-foreground">from</span>
        <span className="text-3xl font-bold text-foreground">
          ${property.pricing.basePrice}
        </span>
        <span className="text-muted-foreground">/ night</span>
      </div>

      {homeReviews ? (
        <p className="mb-4 flex items-center gap-2 text-sm text-foreground">
          <Star className="size-4 fill-accent text-accent" />
          <span className="font-semibold">{homeReviews.rating.toFixed(2)}</span>
          <span className="text-muted-foreground">
            from {homeReviews.count} review{homeReviews.count === 1 ? '' : 's'}
          </span>
        </p>
      ) : (
        <p className="mb-4 text-sm text-muted-foreground">
          No guest rating is published for this home yet.
        </p>
      )}

      <p className="mb-6 text-xs text-muted-foreground">
        {BOOKING_SITE_PORTFOLIO_REVIEWS.sourceLabel}:{' '}
        {BOOKING_SITE_PORTFOLIO_REVIEWS.rating.toFixed(2)} from{' '}
        {BOOKING_SITE_PORTFOLIO_REVIEWS.count} reviews
      </p>

      {!quote && (
        <div className="mb-6 space-y-2 text-sm">
          {typeof property.pricing.cleaningFee === 'number' && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Cleaning fee</span>
              <span>{formatMoney(property.pricing.cleaningFee)}</span>
            </div>
          )}
          {property.tax && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">{property.tax.name}</span>
              <span className="text-right">
                {property.tax.percentage}% on {taxAppliesToLabel(property.tax.appliedOnFees)}
                {property.tax.maxNights
                  ? `. Not charged on stays over ${property.tax.maxNights} nights`
                  : ''}
              </span>
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Select dates to see the all-in total, including nightly rate, cleaning fee, and tax.
          </p>
        </div>
      )}

      <div className="mb-4 grid grid-cols-2 gap-3">
        <div
          className="cursor-pointer rounded-lg border border-border p-3 hover:border-accent transition-colors"
          onClick={() => setShowCalendar(true)}
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Check-in
          </p>
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-muted-foreground" />
            <span className={checkIn ? 'text-foreground font-medium' : 'text-muted-foreground'}>
              {formatDate(checkIn)}
            </span>
          </div>
        </div>
        <div
          className="cursor-pointer rounded-lg border border-border p-3 hover:border-accent transition-colors"
          onClick={() => setShowCalendar(true)}
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Check-out
          </p>
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-muted-foreground" />
            <span className={checkOut ? 'text-foreground font-medium' : 'text-muted-foreground'}>
              {formatDate(checkOut)}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowCalendar(!showCalendar)}
        className="w-full flex items-center justify-center gap-2 text-sm text-accent mb-4 hover:underline"
      >
        {showCalendar ? (
          <>
            <ChevronUp className="size-4" />
            Hide calendar
          </>
        ) : (
          <>
            <ChevronDown className="size-4" />
            Show availability calendar
          </>
        )}
      </button>

      {showCalendar && (
        <div className="mb-6 p-4 bg-muted/30 rounded-xl">
          <AvailabilityCalendar
            propertyId={property.id}
            selectedCheckIn={checkIn}
            selectedCheckOut={checkOut}
            onSelectCheckIn={setCheckIn}
            onSelectCheckOut={setCheckOut}
            onAvailabilityLoaded={setAvailabilityDays}
            minNights={property.minNights}
          />
        </div>
      )}

      <div className="mb-6 space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Guests
        </label>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full appearance-none rounded-lg border border-border bg-background py-3 pl-10 pr-3 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {Array.from({ length: property.guests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} guest{n !== 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loadingQuote && checkIn && checkOut && (
        <div className="mb-6 py-8 flex flex-col items-center justify-center gap-3">
          <Loader2 className="size-6 text-accent animate-spin" />
          <p className="text-sm text-muted-foreground">Getting exact pricing...</p>
        </div>
      )}

      {quoteError && checkIn && checkOut && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="size-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-red-700 font-medium">Unable to get quote</p>
            <p className="text-xs text-red-600 mt-1">{quoteError}</p>
          </div>
        </div>
      )}

      {quote && !loadingQuote && (
        <div className="mb-6 space-y-2 text-sm">
          {quote.lineItems.map((item, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-muted-foreground">{item.name}</span>
              <span className="text-foreground">
                {formatMoney(item.amount)}
              </span>
            </div>
          ))}
          <div className="flex justify-between pt-2 border-t border-border font-semibold text-base">
            <span>All-in total</span>
            <span>{formatMoney(quote.total)}</span>
          </div>
        </div>
      )}

      <div className="mb-4 space-y-2 text-sm text-muted-foreground">
        <p className="flex justify-between gap-4">
          <span>Minimum stay</span>
          <span className="font-medium text-foreground text-right">
            {checkIn
              ? `${selectedMinNights} night${selectedMinNights === 1 ? '' : 's'}`
              : calendarMinNights.min === calendarMinNights.max
                ? `${calendarMinNights.min} night${calendarMinNights.min === 1 ? '' : 's'}`
                : `${calendarMinNights.min} to ${calendarMinNights.max} nights, depending on dates`}
          </span>
        </p>
        {!checkIn && property.minNights !== calendarMinNights.max && (
          <p className="text-xs">
            The listing default is {property.minNights} night{property.minNights === 1 ? '' : 's'}.
            Some dates require a longer stay.
          </p>
        )}
        <p>{DIRECT_BOOKING_CANCELLATION_POLICY}</p>
        <p>
          Questions? Call{' '}
          <a
            href={`tel:${PRIMARY_PHONE_E164}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            (858) 244-9400
          </a>
        </p>
      </div>

      <Button
        onClick={handleBookNow}
        disabled={!canBook}
        className="btn-gold w-full h-14 text-base gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loadingQuote ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Loading...
          </>
        ) : canBook ? (
          'Book Now'
        ) : (
          'Select Dates to Book'
        )}
      </Button>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        {quote
          ? `All-in total for these dates: ${formatMoney(quote.total)}`
          : 'The all-in total appears here after you select dates.'}
      </p>

      {showCheckout && quote && (
        <CheckoutModal
          property={property}
          quote={quote}
          onClose={() => setShowCheckout(false)}
          onComplete={handleCheckoutComplete}
        />
      )}
    </div>
  )
}
