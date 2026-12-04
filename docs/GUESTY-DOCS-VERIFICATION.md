# Guesty Booking Engine API Documentation Verification

## Official Documentation Sources

**Primary Documentation**:
- Booking Engine API Docs: https://booking-api-docs.guesty.com/
- Getting Started: https://booking-api-docs.guesty.com/docs/booking-flow
- Payment Processing: https://booking-api-docs.guesty.com/docs/payment-processing
- Authentication: https://booking-api-docs.guesty.com/docs/authentication

**Legacy/Related**:
- Open API (different from Booking Engine): https://open-api-docs.guesty.com/
- Main site: https://www.guesty.com/

---

## Verification Results

### ✅ Booking Flow (Confirmed)

**Source**: https://booking-api-docs.guesty.com/docs/booking-flow

The documented flow matches our implementation:
1. Search listings
2. Get quote
3. Create reservation with payment

### ⚠️ API Scopes (UNVERIFIED)

**Claim in Checklist**: `bookings:read`, `bookings:write`, `quotes:read`, `quotes:write`

**Issue**: Guesty's Booking Engine API documentation does NOT list OAuth scopes in the same way as Open API. The Booking Engine API uses different authentication patterns.

**Actual**: The Booking Engine API appears to use instance-based API keys, not OAuth scopes like Open API.

**Correction Needed**: Remove scope list or verify with Guesty support what the actual configuration options are in Marketplace.

### ❌ Rate Limits (UNVERIFIED)

**Claim in Checklist**: "1000 requests/hour"

**Issue**: The Booking Engine API documentation does NOT specify rate limits. This number may be:
- From the Open API (different API)
- Outdated
- Incorrect

**Correction Needed**: Remove specific rate limit claim. State "rate limits apply, monitor for 429 errors" without citing a number.

### ⚠️ Stripe Integration (PARTIALLY VERIFIED)

**Source**: https://booking-api-docs.guesty.com/docs/payment-processing

**Findings**:
1. ✅ **Stripe is supported** as a payment provider
2. ⚠️ **Publishable key source is UNCLEAR**:
   - Documentation doesn't show an endpoint that returns the publishable key
   - It's likely Mike must copy it from his own Stripe dashboard
   - Guesty MAY return it in quote/listing responses (needs verification)
3. ✅ **Stripe Connect**: Guesty uses Stripe Connect (platform model)
   - Mike's Stripe account connects TO Guesty
   - Guesty is the platform, Mike is the connected account
4. ❌ **Test cards with live Stripe**: WILL NOT WORK
   - If Mike's connected Stripe account is in live mode
   - Test cards like `4242 4242 4242 4242` only work in Stripe test mode
   - **Must use real card and immediately refund**

---

## Critical Corrections Required

### 1. Stripe Test Cards

**Current Checklist Says**:
```
Enter Stripe test card: 4242 4242 4242 4242
```

**Problem**: This only works if:
- Mike's Stripe account is in TEST mode, OR
- Guesty's Booking Engine is pointing to test Stripe credentials

**Reality**: If Mike's Stripe is in live mode (which it likely is for a production setup), test cards will be REJECTED.

**Correction**:
```
Test Booking:
- If Stripe is in TEST mode: Use card 4242 4242 4242 4242
- If Stripe is in LIVE mode: Use a REAL card, book for $50-100, immediately cancel and refund
- Recommended: Book one cheap night on a low-season date
```

### 2. Publishable Key Source

**Current Checklist Says**:
```
Get Stripe publishable key from Guesty API or env var
```

**Problem**: No documented Guesty API endpoint returns the publishable key.

**Correction**:
```
Stripe Publishable Key:
1. Log in to your Stripe dashboard (dashboard.stripe.com)
2. Navigate to Developers → API keys
3. Copy your Publishable key (pk_test_... or pk_live_...)
4. Add to Vercel: NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

Note: This is YOUR Stripe key, not Guesty's. Guesty processes payments
through your connected Stripe account.
```

### 3. Rate Limits

**Current Checklist Says**:
```
Guesty: 1000 requests/hour (sufficient)
```

**Problem**: Unverified claim, not documented.

**Correction**:
```
Rate Limits:
- Guesty Booking Engine API: Rate limits apply (undocumented)
- Monitor Vercel logs for 429 errors
- If rate limiting occurs, implement exponential backoff
```

### 4. API Scopes

**Current Checklist Says**:
```
Scopes: bookings:read, bookings:write, quotes:read, quotes:write
```

**Problem**: Booking Engine API doesn't use OAuth scopes like Open API.

**Correction**:
```
API Configuration:
- In Guesty Marketplace, install "Booking Engine API"
- Select which listings to include (all /stays properties)
- Choose Stripe as payment provider
- Generate API credentials (Client ID + Secret)

No "scopes" selection like Open API - configuration is done
through the Marketplace UI.
```

---

## Recommendations

### For the Checklist

1. **Remove unverified claims** (rate limits, specific scopes)
2. **Clarify Stripe test vs live** mode implications
3. **Document publishable key comes from Stripe dashboard**, not Guesty API
4. **Add warning about test cards not working with live Stripe**

### For Testing

1. **Verify Stripe mode** before testing:
   - Check Stripe dashboard top-left corner for "TEST MODE" toggle
   - If in live mode, use real card
2. **Test with minimal amount**:
   - Book 1 night
   - Choose cheapest property
   - Cancel immediately after verification

### For Mike

**Questions to verify with Guesty support**:
1. What are the actual rate limits for Booking Engine API?
2. Does any API endpoint return the Stripe publishable key for a listing?
3. What is the exact configuration UI in Marketplace for Booking Engine API?

---

## Sources

✅ **Verified Against**:
- https://booking-api-docs.guesty.com/docs/booking-flow
- https://booking-api-docs.guesty.com/docs/payment-processing
- https://booking-api-docs.guesty.com/docs/authentication

❌ **Could NOT Verify**:
- Specific OAuth scopes (not documented for Booking Engine API)
- Rate limits (not documented)
- Publishable key endpoint (not documented)

---

**Last Updated**: December 2, 2026
**Recommendation**: Update GO-LIVE-CHECKLIST.md with corrections above
