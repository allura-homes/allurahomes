# Go-Live Checklist: allurahomes.com/stays Direct Booking

**Target**: Enable real bookings on allurahomes.com with Stripe payment processing via Guesty

---

## Pre-Launch: Guesty Configuration

### Step 1: Create Booking Engine API Instance

**Location**: Guesty Admin → **Marketplace** → **API Integrations**

1. **Find the API**:
   - Search for **"Booking Engine API"** (NOT "Open API")
   - Should show description: "Enable direct bookings through your website"

2. **Click "Connect" or "Install"**

3. **Configure the API Instance**:
   - **Name**: `Allura Homes Direct Booking`
   - **Listings to Include**:
     - ✅ Select ALL active listings that should be bookable on allurahomes.com
     - ⚠️ Only listings included here will be available for direct booking
     - Recommendation: Include all San Diego, Temecula, and LA properties
   
   - **Configuration**: Done through Marketplace UI (no separate "scopes" to select)

4. **Payment Settings**:
   - **Payment Provider**: Select **Stripe**
   - **Stripe Account**: Should show your connected account (already set up)
   - If not connected: Go to Settings → Payments → Stripe and connect
   - **Payment Timing**: Charge at booking (default)
   - **Currency**: USD

5. **Rate Plans**:
   - Ensure each listing has an active rate plan
   - Default rate plan should be enabled for instant booking
   - Minimum stay requirements should be configured

6. **Generate Credentials**:
   - Click **"Generate API Credentials"**
   - **Copy** both:
     - Client ID (starts with `be_`)
     - Client Secret (shown only once - save it!)
   - Store securely (password manager or Vercel dashboard)

7. **Save Configuration**

---

## Step 2: Stripe Configuration

**Location**: [Stripe Dashboard](https://dashboard.stripe.com) → **Developers** → **API Keys**

1. **Check Stripe Mode** (top-left corner of dashboard):
   - If toggle shows **"TEST MODE"**: You're in test mode
   - If toggle shows **"LIVE MODE"** (or no toggle): You're in live mode
   - ⚠️ **This determines whether test cards will work**

2. **Get Publishable Key**:
   - Look for **Publishable key** (starts with `pk_live_...` or `pk_test_...`)
   - For initial testing: Use **Test mode** key (`pk_test_...`) if available
   - For production: Use **Live mode** key (`pk_live_...`)
   - Copy the key
   - **Important**: This is YOUR Stripe key from your dashboard, not from Guesty

3. **Verify Guesty Connection**:
   - Stripe Dashboard → **Connect** → **Connected accounts**
   - Should show Guesty as a connected platform
   - If not: Contact Guesty support to establish connection

3. **Domain Allowlist** (Optional but Recommended):
   - Stripe Dashboard → **Settings** → **API**
   - Add these domains to CORS allowed origins:
     - `https://www.allurahomes.com`
     - `https://allurahomes.com`
     - `https://v0-allura-homes-website-redesign-*.vercel.app` (preview deploys)

4. **Webhook Configuration** (Handled by Guesty):
   - Guesty manages webhooks for payment events
   - No action needed here

---

## Step 3: Vercel Environment Variables

### 3A: Preview Environment (Test First)

**Location**: Vercel Dashboard → Project `v0-allura-homes-website-redesign` → **Settings** → **Environment Variables**

Add these variables for **Preview** environment:

| Variable Name | Value | Notes |
|--------------|-------|-------|
| `GUESTY_BE_CLIENT_ID` | `be_xxx...` | From Guesty Marketplace (Step 1) |
| `GUESTY_BE_CLIENT_SECRET` | `xxx...` | From Guesty Marketplace (Step 1) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_test_xxx...` | From Stripe (Step 2) - **TEST MODE** |
| `NEXT_PUBLIC_MOCK_MODE` | `false` | Disable mock mode for real API |

**How to add**:
1. Click **"Add New"**
2. Enter **Name** and **Value**
3. Select **Preview** environment only
4. Click **"Save"**

### 3B: Production Environment (After Testing)

**After successful test booking on preview**, add the SAME variables for **Production**:

| Variable Name | Value | Environment |
|--------------|-------|-------------|
| `GUESTY_BE_CLIENT_ID` | `be_xxx...` | ✅ Production |
| `GUESTY_BE_CLIENT_SECRET` | `xxx...` | ✅ Production |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_xxx...` | ✅ Production (LIVE KEY) |
| `NEXT_PUBLIC_MOCK_MODE` | `false` | ✅ Production |

⚠️ **Important**: Use `pk_live_...` for production, NOT `pk_test_...`

---

## Step 4: Deploy to Preview

1. **Trigger Preview Deploy**:
   - Vercel will auto-deploy when PR #40 updates
   - Or manually: Vercel Dashboard → Deployments → **Redeploy**
   - Wait for build to complete (2-3 minutes)

2. **Get Preview URL**:
   - Format: `https://v0-allura-homes-website-redesign-{hash}-allura-homes.vercel.app`
   - Find it in: Vercel Dashboard → Deployments → Latest → **Visit**
   - Or: GitHub PR #40 → Vercel bot comment → Click preview link

3. **Verify Build Success**:
   - Preview URL loads without errors
   - Navigate to `/stays` - properties show up
   - Click on a property - detail page loads

---

## Step 5: Test Booking on Preview

### 5A: Create Test Booking

1. **Navigate to preview property page**:
   ```
   https://{preview-url}/stays/{any-property-slug}
   ```

2. **Select dates**:
   - Check-in: 7+ days in future
   - Check-out: 2-4 nights later
   - Guests: 2

3. **Verify quote loads**:
   - Should see exact line items from Guesty
   - Nightly rates, cleaning fee, taxes
   - Total matches what Guesty would charge

4. **Click "Book Now"**

5. **Fill guest info**:
   - Use real email (you'll receive confirmation)
   - Phone: Real or test format `(555) 555-5555`
   - Special requests: Optional

6. **Submit payment**:
   
   **If Stripe is in TEST MODE**:
   - **Test Card**: `4242 4242 4242 4242`
   - **Expiry**: Any future date (e.g., `12/28`)
   - **CVC**: Any 3 digits (e.g., `123`)
   - **ZIP**: Any 5 digits (e.g., `92104`)
   
   **If Stripe is in LIVE MODE** (most likely):
   - ⚠️ **Test cards will NOT work**
   - Use a **REAL credit card**
   - Book the cheapest option (1 night, low-season property)
   - You WILL be charged (plan to cancel and refund immediately)
   - Expected charge: $200-500 depending on property

7. **Click "Complete Booking"**

8. **Expected result**:
   - Processing screen (2-3 seconds)
   - Redirect to confirmation page
   - Confirmation code displayed (e.g., `ALHC7G2K`)
   - Reservation details shown

### 5B: Verify in Guesty

1. Go to **Guesty Admin** → **Reservations**
2. Find the new reservation by confirmation code
3. **Check**:
   - ✅ Status: Confirmed
   - ✅ Payment: Marked as paid
   - ✅ Dates match
   - ✅ Guest details correct
   - ✅ Total amount matches quote

### 5C: Verify in Stripe

1. Go to **Stripe Dashboard** → **Payments**
2. Find the test charge
3. **Check**:
   - ✅ Amount matches booking total
   - ✅ Status: Succeeded
   - ✅ Description includes confirmation code
   - ✅ Connected account: Shows Guesty

### 5D: Verify Email Confirmation

1. Check the email address you used
2. Should receive **Guesty confirmation email** with:
   - Confirmation code
   - Property details
   - Check-in instructions
   - Total charged

### 5E: Cancel Test Booking

**To avoid blocking calendar**:

1. In Guesty Admin → Reservations → Find booking
2. Click **"Cancel Reservation"**
3. Select cancellation reason: **"Test booking"**
4. Confirm cancellation
5. Refund in Stripe:
   - Stripe Dashboard → Payments → Find charge
   - Click **"Refund"** → Full refund
   - Confirm

---

## Step 6: Merge to Main

**After successful test booking** (Steps 5A-5E complete):

1. **In GitHub**:
   - Go to PR #40
   - Review changes one last time
   - Click **"Squash and merge"** or **"Merge pull request"**
   - Confirm merge

2. **Wait for Production Deploy**:
   - Vercel auto-deploys main branch
   - Check Vercel Dashboard → Deployments
   - Wait for "Ready" status (~2-3 minutes)

3. **Verify Production URL**:
   - Visit: `https://www.allurahomes.com/stays`
   - Should see properties loaded
   - Click a property - detail page works

---

## Step 7: Update Site Links to /stays

**After merge**, update these links to point to `/stays` instead of old paths:

### Primary Navigation
- **File**: `components/layout/site-header.tsx` (or similar)
- **Link**: "Stays" or "Vacation Rentals" in main nav
- **Change**: `href="/properties"` → `href="/stays"`

### Homepage CTAs
- **File**: `app/page.tsx` or `app/index.tsx`
- **Links**:
  - "Browse Our Homes" button → `href="/stays"`
  - "View Properties" CTA → `href="/stays"`
  - "Book Your Stay" button → `href="/stays"`

### Footer Links
- **File**: `components/layout/site-footer.tsx`
- **Link**: "Vacation Rentals" or "Browse Stays"
- **Change**: Update to `href="/stays"`

### Owner/Property Manager CTA
- **File**: Owner-facing pages
- **Link**: "See Example Listings" or similar
- **Change**: Point to `/stays` to show professional presentation

⚠️ **Do NOT change these now** - just document them for post-launch update

---

## Step 8: Production Test Booking (Real Money)

**After production deploy** (Step 6 complete):

1. **Navigate to production property**:
   ```
   https://www.allurahomes.com/stays/{property-slug}
   ```

2. **Create REAL booking**:
   - Use REAL credit card
   - Select dates: Tonight +7 days (avoid conflicts)
   - Nights: 1 night minimum

3. **Complete checkout**:
   - Real guest info
   - Real payment card (will be charged)
   - **Amount**: Whatever the quote shows (probably $400-800 for 1 night + fees)

4. **Verify**:
   - ✅ Confirmation page loads
   - ✅ Guesty shows reservation
   - ✅ Stripe shows live payment
   - ✅ Email received

5. **Cancel immediately**:
   - Guesty: Cancel reservation
   - Stripe: Issue full refund
   - Calendar: Dates unblock

---

## Step 9: Enable GA4 Key Events

**After first real booking**:

1. **Google Analytics** → Property **G-WHT06K3ZFQ**
2. **Admin** → **Events**
3. **Mark as Key Events**:
   - `view_item` - Property views
   - `begin_checkout` - Checkout starts
   - `add_payment_info` - Payment submitted
   - `purchase` - Booking complete ← **PRIMARY CONVERSION**

4. **Create Funnel**:
   - **Explorations** → **Funnel exploration**
   - Add steps: `view_item` → `begin_checkout` → `add_payment_info` → `purchase`
   - Filter: Page path contains `/stays/`
   - Save as: "Direct Booking Funnel"

---

## Rollback Plan

**If critical issues arise after launch:**

### Option A: Quick Disable (Soft Rollback)

1. **Vercel**: Set `NEXT_PUBLIC_MOCK_MODE=true` in Production
2. **Result**: Bookings disabled, site stays up
3. **Revert**: Remove env var when fixed

### Option B: Full Rollback (Revert Deployment)

1. **Vercel Dashboard** → **Deployments**
2. Find previous stable deployment (before PR #40 merge)
3. Click **"..."** menu → **"Promote to Production"**
4. Confirm promotion
5. **Result**: Site reverts to pre-launch state (old booking flow)

### Option C: Code Revert

1. **In GitHub**:
   ```bash
   git revert {merge-commit-sha}
   git push origin main
   ```
2. Vercel auto-deploys reverted code
3. Wait 2-3 minutes for deployment

---

## Blocking Issues to Check

### Before Go-Live, Verify:

#### 1. Rate Limits
- **Guesty Booking Engine API**: Rate limits apply (not publicly documented)
- **Stripe API**: 100 requests/second (more than sufficient)
- **Monitor**: Vercel Functions logs for 429 errors
- **If rate limiting occurs**: Implement exponential backoff in code

#### 2. Listings Enabled
- All properties shown on `/stays` have:
  - ✅ Active rate plans in Guesty
  - ✅ Minimum 5 photos
  - ✅ Accurate pricing
  - ✅ Available dates (not all blocked)

#### 3. Cancellation Policy Display
- **Current**: Shows policy from Guesty quote response
- **Verify**: Each listing has cancellation policy set in Guesty
- **If missing**: Set default flexible policy in Guesty Settings

#### 4. Payment Processing
- **Stripe account**: Connected to Guesty
- **Business verification**: Complete (required for live mode)
- **Bank account**: Linked for payouts

#### 5. Legal/Compliance
- **Terms**: Displayed at checkout
- **Privacy policy**: Linked in footer
- **Refund policy**: Shown before payment
- **Entity**: "Allura Homes LLC" in confirmation
- **Contact**: (858) 244-9400 displayed

#### 6. Email Confirmations
- **Test**: Guesty sends confirmation emails
- **Branding**: Emails show "Allura Homes"
- **Content**: Includes check-in instructions

---

## Success Criteria

✅ **Preview test booking** completes without errors  
✅ **Reservation appears** in Guesty within 30 seconds  
✅ **Payment processes** in Stripe (test mode)  
✅ **Confirmation email** received by guest  
✅ **Production deploy** succeeds  
✅ **Production test booking** works (refunded)  
✅ **GA4 events** fire correctly  
✅ **No console errors** in browser  

---

## Post-Launch Monitoring (First 48 Hours)

### Check Daily:

1. **Vercel Logs**:
   - Any 500 errors?
   - API timeouts?

2. **Guesty Reservations**:
   - All bookings confirmed?
   - Payments captured?

3. **Stripe Dashboard**:
   - Any failed charges?
   - Disputes or chargebacks?

4. **GA4 Real-Time**:
   - Purchase events firing?
   - Transaction IDs present?

5. **User Feedback**:
   - Support emails?
   - Booking issues reported?

### Expected Metrics:

- **Conversion rate**: 2-5% of property page views
- **Booking time**: 2-3 minutes average
- **Cart abandonment**: <50% at checkout
- **Payment success**: >95% of attempts

---

## Support Contacts

**Guesty Support**: support@guesty.com | Live chat in dashboard  
**Stripe Support**: https://support.stripe.com | Email support@stripe.com  
**Vercel Support**: https://vercel.com/support (Pro plan)

**Emergency Rollback**: See "Rollback Plan" section above

---

## Final Pre-Launch Checklist

- [ ] Booking Engine API credentials created in Guesty
- [ ] All target listings included in API instance
- [ ] Stripe payment provider configured
- [ ] Stripe publishable key obtained
- [ ] Environment variables set in Vercel Preview
- [ ] Preview deploy succeeded
- [ ] Test booking completed on preview
- [ ] Reservation appeared in Guesty
- [ ] Test booking canceled and refunded
- [ ] Environment variables set in Vercel Production
- [ ] PR #40 merged to main
- [ ] Production deploy succeeded
- [ ] Production site loads at www.allurahomes.com/stays
- [ ] Real test booking completed (and refunded)
- [ ] GA4 key events marked
- [ ] Rollback plan documented and understood

**When all checked**: 🎉 You're live! Direct bookings enabled on allurahomes.com

---

**Last Updated**: December 1, 2026  
**PR**: #40  
**Branch**: `cursor/guesty-booking-engine-integration-428e`
