import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ContentSection } from '@/components/sections/content-section'
import { SectionHeading } from '@/components/section-heading'
import { SiteButton } from '@/components/site-button'
import { BRAND } from '@/lib/constants'
import { HOUSING_PARTNERS_PATH, PRIMARY_PHONE_E164 } from '@/lib/site-config'

const PHONE_LABEL = '(858) 244-9400'
const REQUEST_HREF = '/contact?subject=partnership'
const CALL_HREF = BRAND.calendarUrl

const CDI_ALE_HREF = 'https://www.insurance.ca.gov/0400-news/0102-alerts/2025/Insurance-coverage-for-additional-living.cfm'
const STATUTE_HREF = 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=INS&sectionNum=2060'
const SB876_HREF = 'https://www.insurance.ca.gov/0400-news/0100-press-releases/2026/release034-2026.cfm'

export const housingPartnersSeo = {
  title: 'Housing Partners | Furnished 30+ Night Homes | Allura',
  description: 'Furnished San Diego homes for 30+ night stays, from a boutique manager with a 24-hour support line. Send a request or book a call.',
  url: `https://www.allurahomes.com${HOUSING_PARTNERS_PATH}`,
}

const offers = [
  'Furnished homes for stays of 30+ nights in San Diego. These are furnished stays, not 1-year leases.',
  `A small, hands-on team, and local support 24 hours a day at ${PHONE_LABEL}.`,
  'Fewer than two dozen homes, managed in San Diego since 2013, with a 4.9-star guest rating in 2025. Airbnb Superhost. Vrbo Premier Host.',
  'ID and background checks, a detailed written stay agreement, and mandatory damage waiver protection on every monthly stay.',
  'Monthly cleanings that double as check-ins, and a local team guests can call during the stay.',
]

const steps = [
  'Send the dates, the area, household size, pets and vehicles.',
  'We tell you which homes fit, or we tell you plainly if nothing is open.',
  'A written stay agreement sets the dates. The stay is not a 1-year lease.',
  `During the stay, guests reach local support at ${PHONE_LABEL}.`,
]

const requestDetails = [
  'Move-in date and how long you expect the stay to run',
  'Area or neighborhood',
  'Bedrooms',
  'Household size, adults and children',
  'Pets',
  'Parking or vehicles',
  'Accessibility needs',
  'How you expect the stay to be paid',
]

const terms = [
  'Stays run 30 nights or longer. They are not 1-year leases.',
  'We do not publish a maximum length. Tell us how long you expect the stay to run.',
  'Pets, furnishing and what each home includes are confirmed per home.',
]

function PhoneLink({ className }: { className?: string }) {
  return <a href={`tel:${PRIMARY_PHONE_E164}`} className={className}>{PHONE_LABEL}</a>
}

function EmailLink({ className }: { className?: string }) {
  return <a href={`mailto:${BRAND.email}`} className={className}>{BRAND.email}</a>
}

function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className ?? 'underline underline-offset-4'}>{children}</a>
}

function PartnerActions({ dark = false, showNote = true }: { dark?: boolean; showNote?: boolean }) {
  const quiet = dark ? 'text-primary-foreground/75' : 'text-muted-foreground'
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:justify-center">
        <SiteButton href={REQUEST_HREF}>Send a Placement Request</SiteButton>
        <SiteButton href={CALL_HREF} variant="secondary" dark={dark}>Book a 30-Minute Call</SiteButton>
      </div>
      <p className={`text-sm ${quiet}`}>
        Call <PhoneLink className="underline underline-offset-4" /> or email <EmailLink className="underline underline-offset-4" />
      </p>
      {showNote && <p className={`max-w-xl text-sm ${quiet}`}>Start with the request so your call begins with the details. Then book a time.</p>}
    </div>
  )
}

export function HousingPartnersContent() {
  return (
    <>
      <section className="bg-navy-deep pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm text-primary-foreground/60">
            <Link href="/" className="underline-offset-4 hover:text-gold hover:underline">Home</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="text-primary-foreground/80">Housing Partners</span>
          </nav>
          <p className="font-serif text-sm tracking-wide text-gold-light">For insurance, relocation and corporate placement teams.</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-display)' }}>
            Housing partners. Furnished San Diego homes for stays of 30+ nights.
          </h1>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-gold" />
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
            Allura Homes is a boutique San Diego manager, founded in 2013, with fewer than two dozen homes, including furnished stays of 30+ nights. If you place clients who need a managed home for a month or longer, we would like to hear from you.
          </p>
          <p className="mt-4 leading-relaxed text-primary-foreground/70">
            Reaching this page does not mean every home is open to a placement. We confirm availability for the specific home.
          </p>
          <div className="mt-10">
            <PartnerActions dark />
          </div>
        </div>
      </section>

      <ContentSection>
        <SectionHeading
          title="What Allura offers placement partners"
          subtitle="These are the facts we can stand behind today. Details that depend on the house are confirmed when you reach out."
        />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ul className="space-y-4">
            {offers.map(item => (
              <li key={item} className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">{item}</li>
            ))}
          </ul>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/property-south-park.webp"
                alt="Furnished Allura home in San Diego at dusk, with the living room visible through open doors"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A furnished Allura home in San Diego. Which homes can take a placement is confirmed when you reach out.
            </figcaption>
          </figure>
        </div>
      </ContentSection>

      <ContentSection muted id="request-details" className="scroll-mt-28">
        <SectionHeading title="How a request works" />
        <ol className="grid gap-4 lg:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-4 rounded-xl border border-border bg-background p-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-deep font-headline text-sm text-gold" style={{ fontFamily: 'var(--font-headline)' }}>{index + 1}</span>
              <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>What to include in a request</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {requestDetails.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Tell us how your organization pays, and we will confirm what is possible for that stay. Please do not send claim numbers or policyholder details with a first request.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>Stay terms</h3>
            <ul className="mt-4 space-y-3">
              {terms.map(item => (
                <li key={item} className="rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-muted-foreground">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </ContentSection>

      <ContentSection id="ale" className="scroll-mt-28">
        <SectionHeading title="Insurance temporary housing (ALE): how it works in California" />
        <article className="mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wide text-gold-dark">Rules checked December 17, 2026.</p>
          <p className="mt-4 text-lg leading-relaxed text-navy-deep">
            Additional living expenses, also called Loss of Use or Fair Rental Value, pay the extra cost of living elsewhere when a covered peril makes a home unsafe to live in. The California Department of Insurance explains this in its{' '}
            <ExternalLink href={CDI_ALE_HREF}>alert on additional living expenses</ExternalLink>.
          </p>

          <h3 className="mt-10 text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>What ALE pays for</h3>
          <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
            <p>It covers the increase over normal living costs, not ordinary spending. The Department lists food and housing, telephone or utility installation at a temporary residence, extra transportation to work or school, relocation and storage, and furniture rental. Keep bills and receipts, including hotel bills, clothing and food.</p>
            <p>ALE can apply even when the building is undamaged, if a covered peril leaves the home without water, sewer or power. An insurer may instead provide a reasonable alternative, such as a generator.</p>
          </div>

          <h3 className="mt-10 text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>How long ALE lasts in California</h3>
          <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              For a covered loss tied to a declared state of emergency,{' '}
              <ExternalLink href={STATUTE_HREF}>California Insurance Code section 2060</ExternalLink>
              {' '}requires at least 24 months of ALE from the start of the loss, subject to the rest of the policy. If rebuilding is delayed by circumstances beyond the policyholder&apos;s control, and the policyholder has acted in good faith and with reasonable diligence, the insurer must add up to 12 more months (36 at most). Examples include permit delays, lack of materials and lack of contractors. Further six-month extensions are for good cause. A dollar limit can run out first.
            </p>
            <p>Those minimums are for state-of-emergency losses. For an everyday loss, such as a burst pipe or a kitchen fire, the policy sets the length and the limit. Ask the adjuster. Most renters&apos; policies end sooner: until the renter can move back, or has had a reasonable time to find another rental, whichever is less.</p>
            <p>
              If the 24-month rule does not apply, a civil-authority order tied to a covered peril carries at least two weeks, with two-week extensions for good cause. Public-safety power shutoffs are excluded. Starting{' '}
              <ExternalLink href={SB876_HREF}>January 1, 2027</ExternalLink>
              , insurers must offer additional living expenses coverage when a policy is written.
            </p>
          </div>

          <h3 className="mt-10 text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>What to ask the adjuster before booking</h3>
          <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
            <p>Section 2060 requires the insurer to give a homeowner a list of items it believes may be covered. Before booking, ask for:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>that list of covered items</li>
              <li>the dollar limit and the time limit</li>
              <li>whether the insurer pays the housing provider or reimburses the household</li>
              <li>what size of home is approved</li>
              <li>which receipts to keep</li>
              <li>whether an ALE housing company is already searching</li>
            </ul>
            <p>Allura does not decide any of this.</p>
          </div>

          <h3 className="mt-10 text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>Hotel or a furnished home</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A hotel can work for the first nights. For a repair that runs a month or more, a furnished home gives separate bedrooms, a kitchen and laundry, so daily routines carry on.
          </p>

          <h3 className="mt-10 text-xl font-semibold text-navy-deep" style={{ fontFamily: 'var(--font-headline)' }}>What a furnished 30+ night stay with Allura looks like</h3>
          <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Allura manages furnished stays of 30+ nights in San Diego, not 1-year leases. The portfolio is fewer than two dozen homes. We have managed in San Diego since 2013, with a 4.9-star guest rating in 2025. Every monthly guest goes through ID and background checks and signs a detailed written stay agreement. Damage waiver protection is mandatory. Monthly cleanings double as check-ins. Local support answers 24 hours a day at <PhoneLink className="underline underline-offset-4" />.
            </p>
            <p>Which homes are open, pets, furnishing, utilities, internet and a longer stay are confirmed per home when you reach out.</p>
          </div>

          <div id="ask" className="scroll-mt-28 mt-14 rounded-xl bg-navy-deep px-6 py-10 text-center text-primary-foreground lg:px-10">
            <h3 className="text-3xl font-bold md:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>Ask about a home</h3>
            <p className="mt-3 font-serif text-lg text-gold-light">Your clients. A higher standard.</p>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-primary-foreground/80">
              Choose Partnership Opportunity on the contact form.
            </p>
            <div className="mt-8">
              <PartnerActions dark />
            </div>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-primary-foreground/70">
              Please do not send claim numbers or policyholder details with a first request.{' '}
              <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link>.
            </p>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Own a San Diego home and wondering who books stays of 30+ nights?{' '}
            <Link href="/property-management/furnished-monthly-rentals" className="font-medium text-navy-deep underline underline-offset-4">See how Allura manages furnished monthly rentals.</Link>
          </p>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              This is general information, not legal or coverage advice. Confirm coverage with your policy and your adjuster before anyone books. For a claim question or a dispute, call the California Department of Insurance at{' '}
              <a href="tel:+18009274357" className="underline underline-offset-4">1-800-927-4357</a>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              <ExternalLink href={CDI_ALE_HREF}>Department of Insurance alert</ExternalLink>
              {'. '}
              <ExternalLink href={STATUTE_HREF}>Insurance Code section 2060</ExternalLink>
              {'. '}
              <ExternalLink href={SB876_HREF}>September 28, 2026 announcement</ExternalLink>.
            </p>
          </div>
        </article>
      </ContentSection>
    </>
  )
}
