'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Loader2, Check, AlertCircle, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Quote } from '@/lib/guesty/booking-engine'
import type { Property } from '@/lib/guesty/types'
import { trackAddPaymentInfo } from '@/lib/analytics/gtm'
import {
  initializeStripe,
  createStripeToken,
  createMockStripeToken,
} from '@/lib/guesty/stripe-integration'
import type { Stripe, StripeCardElement } from '@stripe/stripe-js'
import { UNREADABLE_CANCELLATION_POLICY } from '@/lib/stays/cancellation-policy'

interface CheckoutModalProps {
  property: Property
  quote: Quote
  onClose: () => void
  onComplete: (reservationId: string, confirmationCode: string, guestEmail: string) => void
}

export function CheckoutModal({
  property,
  quote,
  onClose,
  onComplete,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'guest-info' | 'payment' | 'processing'>(
    'guest-info'
  )
  const [error, setError] = useState<string | null>(null)

  // Guest info
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')

  // Stripe integration
  const [stripe, setStripe] = useState<Stripe | null>(null)
  const [cardElement, setCardElement] = useState<StripeCardElement | null>(null)
  const [stripeLoading, setStripeLoading] = useState(false)
  const [stripeError, setStripeError] = useState<string | null>(null)
  const cardElementRef = useRef<HTMLDivElement>(null)

  // Billing details
  const [billingZip, setBillingZip] = useState('')

  // Mock mode detection
  const isMockMode = process.env.NEXT_PUBLIC_MOCK_MODE === 'true' || 
                     !process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Initialize Stripe when moving to payment step
  useEffect(() => {
    if (step === 'payment' && !stripe && !isMockMode) {
      setStripeLoading(true)
      setStripeError(null)

      initializeStripe(property.id)
        .then((stripeInstance) => {
          setStripe(stripeInstance)
          
          // Create card element
          const elements = stripeInstance.elements()
          const card = elements.create('card', {
            style: {
              base: {
                fontSize: '16px',
                color: '#1f2937',
                fontFamily: 'system-ui, sans-serif',
                '::placeholder': {
                  color: '#9ca3af',
                },
              },
              invalid: {
                color: '#ef4444',
              },
            },
            hidePostalCode: false,
          })

          if (cardElementRef.current) {
            card.mount(cardElementRef.current)
            setCardElement(card)
          }

          card.on('change', (event) => {
            if (event.error) {
              setStripeError(event.error.message)
            } else {
              setStripeError(null)
            }
          })

          setStripeLoading(false)
        })
        .catch((err) => {
          console.error('Stripe initialization error:', err)
          setStripeError('Failed to load payment form. Please refresh and try again.')
          setStripeLoading(false)
        })
    }
  }, [step, stripe, property.id, isMockMode])

  const handleGuestInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validate
    if (!firstName || !lastName || !email || !phone) {
      setError('Please fill in all required fields')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setStep('payment')
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setStripeError(null)

    // Track payment info submission
    trackAddPaymentInfo(
      property.id,
      property.title,
      property.location.city,
      property.bedrooms,
      quote.total,
      quote.nights,
      'stripe',
      quote.currency
    )

    setStep('processing')

    try {
      let paymentToken: string

      if (isMockMode) {
        // Mock mode: generate fake token
        paymentToken = createMockStripeToken()
      } else {
        // Real Stripe: tokenize card
        if (!stripe || !cardElement) {
          throw new Error('Payment form not initialized')
        }

        paymentToken = await createStripeToken(stripe, cardElement, {
          name: `${firstName} ${lastName}`,
          email,
          address: {
            postal_code: billingZip,
          },
        })
      }

      // Create reservation with Stripe token
      const res = await fetch('/api/guesty/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteId: quote.quoteId,
          ratePlanId: quote.ratePlanId,
          guest: {
            firstName,
            lastName,
            email,
            phone,
          },
          paymentToken,
          paymentMethod: 'stripe',
          specialRequests,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create reservation')
      }

      const { reservation } = data
      onComplete(reservation.reservationId, reservation.confirmationCode, email)
    } catch (err) {
      console.error('Reservation error:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to complete booking. Please try again.'
      )
      setStep('payment')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="relative bg-background rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Complete Your Booking</h2>
          <button
            onClick={onClose}
            disabled={step === 'processing'}
            className="p-2 hover:bg-muted rounded-full transition-colors disabled:opacity-50"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-4 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div
                className={`size-8 rounded-full flex items-center justify-center ${
                  step === 'guest-info'
                    ? 'bg-accent text-white'
                    : 'bg-green-500 text-white'
                }`}
              >
                {step === 'guest-info' ? '1' : <Check className="size-4" />}
              </div>
              <span className="text-sm font-medium">Guest Info</span>
            </div>
            <div className="flex-1 h-px bg-border" />
            <div className="flex items-center gap-2">
              <div
                className={`size-8 rounded-full flex items-center justify-center ${
                  step === 'payment' || step === 'processing'
                    ? 'bg-accent text-white'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                2
              </div>
              <span className="text-sm font-medium">Payment</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="size-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Booking Summary */}
        <div className="px-6 py-4 bg-muted/30">
          <h3 className="font-semibold mb-2">{property.title}</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>
              {new Date(quote.checkIn).toLocaleDateString()} -{' '}
              {new Date(quote.checkOut).toLocaleDateString()}
            </p>
            <p>
              {quote.nights} night{quote.nights !== 1 ? 's' : ''} ·{' '}
              {quote.guests} guest{quote.guests !== 1 ? 's' : ''}
            </p>
            <p className="font-semibold text-foreground pt-2">
              Total: ${quote.total.toFixed(2)} {quote.currency}
            </p>
          </div>
        </div>

        {/* Guest Info Form */}
        {step === 'guest-info' && (
          <form onSubmit={handleGuestInfoSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">
                Phone <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 555-5555"
                required
              />
            </div>

            <div>
              <Label htmlFor="specialRequests">
                Special Requests (Optional)
              </Label>
              <Textarea
                id="specialRequests"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Early check-in, crib, high chair, etc."
                rows={3}
              />
            </div>

            {/* Cancellation Policy */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">
                Cancellation Policy
              </h4>
              <p className="text-sm text-muted-foreground">
                {quote.cancellationPolicy?.description ||
                  property.cancellationPolicy ||
                  UNREADABLE_CANCELLATION_POLICY}
              </p>
            </div>

            <Button type="submit" className="btn-gold w-full h-12">
              Continue to Payment
            </Button>
          </form>
        )}

        {/* Payment Form */}
        {step === 'payment' && (
          <form onSubmit={handlePaymentSubmit} className="p-6 space-y-4">
            {isMockMode ? (
              // Mock mode: Simple card input (no real Stripe)
              <>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                  <p className="text-sm text-blue-800 font-medium">
                    🧪 Test Mode Active
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Use any test card number. No real charges will be made.
                  </p>
                </div>
                
                <div>
                  <Label htmlFor="mockCard">
                    Test Card Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="mockCard"
                    defaultValue="4242 4242 4242 4242"
                    placeholder="4242 4242 4242 4242"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="mockExpiry">Expiry</Label>
                    <Input
                      id="mockExpiry"
                      defaultValue="12/28"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingZip">ZIP Code</Label>
                    <Input
                      id="billingZip"
                      value={billingZip}
                      onChange={(e) => setBillingZip(e.target.value)}
                      placeholder="92104"
                    />
                  </div>
                </div>
              </>
            ) : (
              // Real Stripe mode
              <>
                <div>
                  <Label className="mb-2 block">
                    Card Details <span className="text-red-500">*</span>
                  </Label>
                  <div
                    ref={cardElementRef}
                    className="p-3 border border-input rounded-md bg-background min-h-[44px]"
                  />
                  {stripeError && (
                    <p className="text-sm text-red-600 mt-1">{stripeError}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="billingZip">
                    Billing ZIP Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="billingZip"
                    value={billingZip}
                    onChange={(e) => setBillingZip(e.target.value)}
                    placeholder="92104"
                    required
                  />
                </div>

                {stripeLoading && (
                  <div className="flex items-center justify-center gap-2 py-4">
                    <Loader2 className="size-5 animate-spin text-accent" />
                    <span className="text-sm text-muted-foreground">
                      Loading payment form...
                    </span>
                  </div>
                )}
              </>
            )}

            <div className="p-4 bg-muted rounded-lg text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <CreditCard className="size-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground mb-1">
                    Secure Payment via Stripe
                  </p>
                  <p>
                    Your payment is processed securely through Stripe. You will be
                    charged ${quote.total.toFixed(2)} {quote.currency}.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                onClick={() => setStep('guest-info')}
                variant="outline"
                className="flex-1"
                disabled={stripeLoading}
              >
                Back
              </Button>
              <Button 
                type="submit" 
                className="btn-gold flex-1 h-12"
                disabled={stripeLoading || (!isMockMode && !cardElement)}
              >
                Complete Booking
              </Button>
            </div>
          </form>
        )}

        {/* Processing State */}
        {step === 'processing' && (
          <div className="p-12 flex flex-col items-center justify-center gap-4">
            <Loader2 className="size-12 text-accent animate-spin" />
            <h3 className="text-xl font-semibold">Processing Your Booking</h3>
            <p className="text-muted-foreground text-center">
              Please wait while we confirm your reservation...
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
