# Stripe Implementation Notes

## Implementation Details

This document describes how Stripe payment processing is integrated with Guesty Booking Engine API for allurahomes.com/stays.

---

## Architecture

### Payment Flow

```
Guest → Stripe.js (tokenize) → allurahomes.com → Guesty BE API → Stripe (charge)
                                                                      ↓
                                                            Connected Account
                                                            (Allura Homes)
```

1. **Client-side**: Guest enters card details in Stripe Elements
2. **Tokenization**: Stripe.js creates secure token (card data never hits our server)
3. **API call**: Send token to `/api/guesty/reservations`
4. **Guesty processes**: Booking Engine API charges via connected Stripe account
5. **Confirmation**: Reservation created, payment captured

---

## Code Structure

### Client-Side Integration

**File**: `components/stays/checkout-modal.tsx`

```typescript
// Initialize Stripe with publishable key
const stripe = await initializeStripe(property.id)

// Create card element
const elements = stripe.elements()
const card = elements.create('card', { ... })
card.mount(elementRef)

// Tokenize on submit
const token = await createStripeToken(stripe, card, billingDetails)
```

### Helper Module

**File**: `lib/guesty/stripe-integration.ts`

- `initializeStripe()` - Load Stripe.js with publishable key
- `getStripePublishableKey()` - Fetch from Guesty API or env var
- `createStripeToken()` - Tokenize card element
- `createMockStripeToken()` - Generate fake token for testing

### API Endpoint

**File**: `app/api/guesty/stripe-config/[id]/route.ts`

- GET `/api/guesty/stripe-config/[listingId]`
- Returns: `{ publishableKey: 'pk_...', provider: 'stripe' }`
- In mock mode: Returns test key
- In production: Returns env var or fetches from Guesty

### Reservation API

**File**: `app/api/guesty/reservations/route.ts`

```typescript
POST /api/guesty/reservations
{
  quoteId: string,
  ratePlanId: string,
  guest: { ... },
  paymentToken: string,  // Stripe token from client
  paymentMethod: 'stripe'
}
```

---

## Guesty Booking Engine API Integration

### Payment Processing Endpoint

**API**: `POST https://booking-api.guesty.com/api/reservations`

**Request Body**:
```json
{
  "quoteId": "quote_abc123",
  "ratePlanId": "rp_xyz789",
  "guest": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+15555555555"
  },
  "payment": {
    "token": "tok_1234567890",
    "provider": "stripe"
  }
}
```

**Response**:
```json
{
  "reservationId": "res_abc123",
  "confirmationCode": "ALHC7G2K",
  "status": "confirmed",
  "payment": {
    "total": 1250.00,
    "currency": "USD",
    "status": "captured"
  }
}
```

---

## Environment Variables

### Required

| Variable | Environment | Example | Purpose |
|----------|-------------|---------|---------|
| `GUESTY_BE_CLIENT_ID` | All | `be_abc123...` | Booking Engine API auth |
| `GUESTY_BE_CLIENT_SECRET` | All | `secret_xyz...` | Booking Engine API auth |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | All | `pk_test_...` | Client-side Stripe init |

### Optional

| Variable | Environment | Example | Purpose |
|----------|-------------|---------|---------|
| `NEXT_PUBLIC_MOCK_MODE` | Dev/Test | `true` | Disable real API calls |

---

## Mock Mode

When `NEXT_PUBLIC_MOCK_MODE=true` or Stripe key is missing:

### Behavior

- Shows "🧪 Test Mode Active" banner
- Simple card input (no Stripe Elements)
- Generates fake token: `tok_mock_1234567890_abc`
- Mock reservation response with `ALHABC123` confirmation codes
- No real Stripe or Guesty API calls

### Use Cases

- **PR review**: Verify UI/UX without credentials
- **Local development**: Work without API access
- **Demo**: Show checkout flow to stakeholders
- **Testing**: Automated tests without external dependencies

---

## Security

### PCI Compliance

✅ **Card data never touches our server**  
- Stripe Elements handles all card input
- Tokenization happens client-side
- Only tokens are sent to our API

✅ **Tokens are single-use**  
- Each token can only be charged once
- Expired tokens cannot be reused
- Token theft is useless without additional verification

✅ **HTTPS required**  
- Stripe.js refuses to load on non-HTTPS pages
- Vercel enforces HTTPS on all production domains

### Error Handling

```typescript
try {
  const token = await createStripeToken(stripe, card, details)
} catch (error) {
  // User-friendly error shown in UI
  // Technical details logged for debugging
}
```

Common errors:
- Invalid card number
- Expired card
- Insufficient funds (declined by issuer)
- Network timeout

---

## Testing

### Test Cards (Stripe Test Mode)

| Card Number | Result |
|-------------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Declined |
| `4000 0000 0000 9995` | Insufficient funds |
| `4000 0000 0000 0069` | Expired card |

**Expiry**: Any future date (e.g., `12/28`)  
**CVC**: Any 3 digits (e.g., `123`)  
**ZIP**: Any 5 digits (e.g., `92104`)

### Test Workflow

1. Set `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...`
2. Navigate to `/stays/[property-slug]`
3. Select dates → "Book Now"
4. Fill guest info
5. Enter test card `4242 4242 4242 4242`
6. Complete booking
7. Verify in Guesty (test reservation)
8. Verify in Stripe (test charge)
9. Cancel and refund

---

## Production Considerations

### Stripe Account Requirements

- ✅ Business verification complete
- ✅ Bank account connected for payouts
- ✅ Connected to Guesty via Stripe Connect
- ✅ Webhooks configured by Guesty

### Monitoring

**Stripe Dashboard**:
- Failed payments
- Dispute rate
- Refund requests

**Guesty Dashboard**:
- Reservation status
- Payment reconciliation
- Guest communication

**Vercel Logs**:
- API errors
- Token creation failures
- Network timeouts

### Rate Limits

**Stripe API**: 100 requests/second (more than sufficient)  
**Guesty BE API**: 1000 requests/hour (should be adequate)

If limits are hit:
- Implement exponential backoff
- Cache quote responses (30 seconds)
- Queue reservation creation

---

## Troubleshooting

### "Failed to load payment form"

**Cause**: Stripe.js couldn't initialize  
**Fix**: Check publishable key is valid (`pk_test_...` or `pk_live_...`)

### "Payment token invalid"

**Cause**: Stripe token expired or already used  
**Fix**: Generate new token (happens automatically on retry)

### "Payment declined"

**Cause**: Card issuer rejected charge  
**Fix**: Guest must contact their bank or use different card

### "Reservation created but payment pending"

**Cause**: Stripe charge initiated but not yet captured  
**Fix**: Check Stripe dashboard, may need manual capture

---

## References

### Official Documentation

- **Guesty Booking Engine API**: https://booking-api-docs.guesty.com/docs/booking-flow
- **Guesty Payment Processing**: https://booking-api-docs.guesty.com/docs/payment-processing
- **Stripe.js Reference**: https://stripe.com/docs/js
- **Stripe Elements**: https://stripe.com/docs/payments/elements
- **Stripe Connect**: https://stripe.com/docs/connect

### Support

- **Guesty**: support@guesty.com
- **Stripe**: support@stripe.com
- **Vercel**: https://vercel.com/support

---

**Last Updated**: December 2, 2026  
**Implementation**: PR #40
