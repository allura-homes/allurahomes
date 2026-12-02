'use client'

/**
 * Stripe Integration for Guesty Booking Engine API
 * 
 * Documentation:
 * - Guesty Booking Engine API: https://booking-api-docs.guesty.com/docs/booking-flow
 * - Stripe payment flow: https://booking-api-docs.guesty.com/docs/payment-processing
 * - Stripe.js integration: https://stripe.com/docs/stripe-js
 * 
 * Flow:
 * 1. Load Stripe.js with publishable key from Guesty (or fallback)
 * 2. Tokenize card using Stripe.js on client
 * 3. Send token to Guesty Booking Engine API for reservation
 * 4. Guesty processes payment with connected Stripe account
 */

import { loadStripe, Stripe, StripeCardElement } from '@stripe/stripe-js'

// Stripe instance cache
let stripeInstance: Stripe | null = null

/**
 * Get Stripe publishable key from Guesty Booking Engine API
 * 
 * According to Guesty docs, the payment provider configuration is retrieved
 * from the listing's rate plan or the reservation quote response.
 * 
 * API endpoint: GET /api/listings/{id}/payment-config
 * Response: { provider: 'stripe', publishableKey: 'pk_...' }
 */
export async function getStripePublishableKey(
  listingId: string
): Promise<string> {
  try {
    // Try to fetch from Guesty API
    const res = await fetch(`/api/guesty/stripe-config/${listingId}`)
    if (res.ok) {
      const data = await res.json()
      if (data.publishableKey) {
        return data.publishableKey
      }
    }
  } catch (error) {
    console.warn('[Stripe] Failed to fetch publishable key from Guesty:', error)
  }

  // Fallback to environment variable
  // In production, this should come from Guesty's API
  const fallbackKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  if (!fallbackKey) {
    throw new Error(
      'Stripe publishable key not available. Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY or ensure Guesty API returns it.'
    )
  }

  return fallbackKey
}

/**
 * Initialize Stripe.js instance
 */
export async function initializeStripe(listingId: string): Promise<Stripe> {
  if (stripeInstance) {
    return stripeInstance
  }

  const publishableKey = await getStripePublishableKey(listingId)
  const stripe = await loadStripe(publishableKey)

  if (!stripe) {
    throw new Error('Failed to load Stripe.js')
  }

  stripeInstance = stripe
  return stripe
}

/**
 * Create payment token from card element
 * 
 * This uses Stripe.js to tokenize the card data securely
 * without sending it through your server
 */
export async function createStripeToken(
  stripe: Stripe,
  cardElement: StripeCardElement,
  billingDetails: {
    name: string
    email: string
    address?: {
      line1?: string
      city?: string
      state?: string
      postal_code?: string
      country?: string
    }
  }
): Promise<string> {
  const { token, error } = await stripe.createToken(cardElement, {
    name: billingDetails.name,
    address_zip: billingDetails.address?.postal_code,
  })

  if (error) {
    throw new Error(error.message || 'Failed to create payment token')
  }

  if (!token) {
    throw new Error('No token returned from Stripe')
  }

  return token.id
}

/**
 * Mock Stripe token for testing without real Stripe
 */
export function createMockStripeToken(): string {
  return `tok_mock_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Validate Stripe publishable key format
 */
export function isValidStripeKey(key: string): boolean {
  return /^pk_(test|live)_[a-zA-Z0-9]{24,}$/.test(key)
}
