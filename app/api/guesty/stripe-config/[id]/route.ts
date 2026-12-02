import { NextRequest, NextResponse } from 'next/server'
import { MOCK_MODE } from '@/lib/guesty/booking-engine'

/**
 * GET /api/guesty/stripe-config/[id]
 * 
 * Get Stripe configuration for a listing from Guesty Booking Engine API
 * 
 * According to Guesty Booking Engine API documentation:
 * https://booking-api-docs.guesty.com/docs/payment-processing
 * 
 * The payment provider configuration is typically included in the quote response
 * or can be fetched separately from the listing's payment settings.
 * 
 * Response: { publishableKey: 'pk_...', accountId: 'acct_...' }
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // In mock mode, return test key
    if (MOCK_MODE) {
      return NextResponse.json({
        publishableKey: 'pk_test_mock_key_for_development',
        provider: 'stripe',
        mockMode: true,
      })
    }

    // In production with real Guesty API:
    // 1. Fetch listing payment configuration from Guesty
    // 2. Extract Stripe publishable key from the connected account
    // 3. Return it to the client
    
    // TODO: Implement real Guesty API call when available
    // For now, return environment variable if set
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    
    if (!publishableKey) {
      return NextResponse.json(
        {
          error: 'Stripe configuration not available',
          message: 'Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY or configure in Guesty',
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      publishableKey,
      provider: 'stripe',
    })
  } catch (error) {
    console.error('[Stripe Config API] Error:', error)
    return NextResponse.json(
      {
        error: 'Failed to get Stripe configuration',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
