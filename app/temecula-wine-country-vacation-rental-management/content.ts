import { AIRBNB_PROFILE_HREF, PRIMARY_PHONE_E164, HOME_COUNT_PHRASE, HOME_COUNT_PHRASE_CAPITALIZED, SHOW_FEES } from '@/lib/site-config'

export type ContentItem = { title: string; body: string }
export type FAQ = { question: string; paragraphs: string[]; link?: { text: string; href: string } }

export const temeculaContent = {
  seo: {
    title: 'Temecula Wine Country Vacation Rental Management | Allura',
    description: `Temecula Valley vacation rental management. The City of Temecula prohibits short-term rentals inside city limits. Unincorporated Wine Country areas fall under Riverside County rules. ${HOME_COUNT_PHRASE_CAPITALIZED}. 4.9 stars in 2025.`,
    url: 'https://www.allurahomes.com/temecula-wine-country-vacation-rental-management',
  },
  header: { brand: 'ALLURA', brandAccent: 'HOMES', home: 'Home', breadcrumb: 'Temecula Wine Country Vacation Rental Management' },
  cta: { primary: 'Get My Free Income Report', secondary: 'Book a 30-Minute Call' },
  hero: {
    eyebrow: 'Temecula Wine Country vacation rental management',
    title: 'Vacation rental management in Temecula Valley Wine Country.',
    emphasis: 'Where regulations allow it.',
    lede: 'Boutique management for Temecula Valley Wine Country and unincorporated Riverside County. The City of Temecula prohibits short-term rentals inside city limits.',
    body: `${HOME_COUNT_PHRASE_CAPITALIZED} managed like they are our own. We handle permitting, TOT, pricing, guest relations, and owner reporting for homes in unincorporated areas where short-term rentals are allowed under Riverside County rules.`,
    imageAlt: 'Temecula Valley Wine Country vineyard at sunset with rolling hills',
    badge: `${HOME_COUNT_PHRASE_CAPITALIZED} under management`, badgeLabel: 'Like our own',
  },
  trust: ['Since 2013', 'Airbnb Superhost', 'Vrbo Premier Host', '4.9 star rating in 2025', `${HOME_COUNT_PHRASE_CAPITALIZED} managed like they are our own.`],
  answer: `Allura Homes manages vacation rentals in Temecula Valley Wine Country and surrounding unincorporated Riverside County areas where short-term rentals are allowed. The City of Temecula prohibits short-term rentals inside city limits. Allura handles Riverside County permits, TOT filing, pricing, guest screening, cleaning coordination, and owner statements. Furnished stays of 30+ nights are available inside city limits where allowed. We evaluate every home individually.`,
  answerFirst: {
    eyebrow: 'Quick answer',
    title: 'Temecula Wine Country vacation rental management, at a glance',
    proseAnswer: `Allura Homes manages vacation rentals in Temecula Valley Wine Country and surrounding unincorporated Riverside County areas where short-term rentals are allowed under county rules. The City of Temecula prohibits short-term rentals inside city limits. Allura handles Riverside County permits, TOT filing, dynamic pricing, guest relations, and owner statements. Furnished stays of 30+ nights are an option inside city limits only where local rules allow. Fees are 20% of the accommodation fare for short-term stays and from 15% for furnished 30+ night stays, with supplies billed at cost.`,
    regulations: {
      title: 'Temecula regulations',
      description: 'The City of Temecula prohibits short-term rentals inside city limits. Temecula Valley Wine Country and other unincorporated Riverside County areas fall under Riverside County Ordinance 927.3, which requires a Short-Term Rental Certificate from the Planning Department. The initial certificate costs $1,077, with annual renewals at $775. Riverside County charges 10% transient occupancy tax (TOT) on stays of 30 days or less, filed quarterly with the Treasurer-Tax Collector. Allura serves as the local contact for homes we manage.',
    },
    fees: {
      title: 'Fees',
      items: [
        { label: 'Short-term stays', value: '20% of the accommodation fare' },
        { label: 'Furnished stays of 30+ nights', value: 'From 15%' },
        { label: 'Supplies', value: 'At cost, with receipts on the monthly statement' },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      description: `${HOME_COUNT_PHRASE_CAPITALIZED}. Local since 2013. Our Temecula-area portfolio includes homes in Murrieta, Menifee, and unincorporated Wine Country areas.`,
    },
    proof: {
      title: 'Proof',
      description: '4.9-star guest rating in 2025. On our booking site, guests have left 98 reviews averaging 4.89.',
    },
    credentials: {
      title: 'Hosting credentials',
      description: 'Vrbo Premier Host. Airbnb Superhost.',
    },
    response: {
      title: 'Response',
      description: 'Local contact available 24/7, with an average response time under 5 minutes.',
    },
    updated: 'Updated December 2026',
  },
  regulations: {
    eyebrow: 'Temecula regulations', title: 'Where you can run short-term rentals in Temecula',
    cityBan: "The City of Temecula prohibits short-term rentals inside city limits. Under Temecula Municipal Code § 17.34.010, a short-term rental means occupancy for less than thirty consecutive calendar days. Rentals of 31 days or more are not considered short-term rentals and may be allowed in residential zones.",
    countyRules: 'Temecula Valley Wine Country properties and other homes in unincorporated Riverside County fall under Riverside County Ordinance 927.3, which requires an annual Short-Term Rental Certificate from the Planning Department before advertising or operating a short-term rental. Initial certificate: $1,077; annual renewal: $775.',
    totRequirements: 'Riverside County charges 10% transient occupancy tax (TOT) on stays of 30 days or less in unincorporated areas. Operators must register with the Treasurer-Tax Collector and file quarterly returns.',
    monthlyOption: 'Furnished stays of 31 days or more may be allowed inside city limits as they fall outside the municipal code's short-term rental definition. We evaluate every home individually. Tell us where your home is located and we will confirm what applies.',
    disclaimer: "This is general information, not legal advice. Contact the City of Temecula Planning Department or Riverside County to confirm your property's status and applicable rules.",
    sources: [
      { label: 'City of Temecula Short-Term Rentals', href: 'https://temeculaca.gov/1241/Short-term-Rentals' },
      { label: 'Temecula Municipal Code § 17.34.010', href: 'https://ecode360.com/42694080' },
      { label: 'Riverside County Ordinance 927.3', href: 'https://rivcocob.org/sites/g/files/aldnop311/files/2026-09/927.3.pdf' },
      { label: 'Riverside County STR Program', href: 'https://planning.rctlma.org/short-term-rental-program' },
      { label: 'Riverside County TOT', href: 'https://countytreasurer.org/tax-collector/transient-occupancy-tax' },
    ],
  },
  services: {
    eyebrow: 'What Allura handles', title: 'Full-service management for Temecula Wine Country',
    lede: "Complete management for homes in unincorporated Riverside County where short-term rentals are allowed, and furnished 31+ day stays inside city limits where permitted.",
    items: [
      { title: 'Permits and TOT filing', body: 'Allura handles Riverside County Short-Term Rental Certificate applications and renewals (Ordinance 927.3), and quarterly TOT filing with the Treasurer-Tax Collector for the homes we manage.' },
      { title: 'Local contact', body: "Allura can be your home's local contact, available 24/7. Under 5 minute average response time." },
      { title: 'Pricing and revenue management', body: 'Daily human-led dynamic pricing updated daily, with distribution across Airbnb, Vrbo, Booking.com, Google Vacation Rentals, and direct booking.' },
      { title: 'Guest screening and support', body: 'Vetting guests, 24/7 messaging, move-in coordination, and conflict resolution.' },
      { title: 'Cleaning and maintenance coordination', body: 'Turnover cleanings, repairs, and preventative upkeep.' },
      { title: 'Photography and listings', body: 'Professional HDR photography and listing copywriting.' },
      { title: 'Owner reporting', body: 'Statements by the 10th of each month, real-time owner portal, monthly check-ins, and quarterly reviews.' },
      { title: 'Furnished 31+ day stays', body: 'Inside city limits where permitted: furnished stays for travel nurses, corporate guests, insurance-displaced households, and relocating families.' },
    ] satisfies ContentItem[],
  },
  homes: {
    eyebrow: "Allura's Temecula-area homes", title: 'Wine Country properties we manage',
    description: 'Our Temecula-area portfolio includes homes in Murrieta, Menifee, and unincorporated Wine Country areas where short-term rentals are allowed under Riverside County rules.',
    evaluation: "We evaluate every home individually. Tell us about yours and we'll confirm what applies at your address.",
  },
  fees: {
    eyebrow: 'Fees', title: 'What Temecula Wine Country management costs', lede: 'Clear fees. Clean statements. No markups.',
    headers: ['Item', 'What you pay'],
    rows: [
      ['Short-term stays (unincorporated areas only)', '20% of the accommodation fare the guest pays'],
      ['Furnished stays of 30+ nights', 'From 15%'],
      ['Supplies', 'At cost. No markup. Receipts with your monthly statement.'],
    ],
    footer: 'We evaluate every home before we take it on.',
  },
  faq: { eyebrow: 'Frequently asked questions', title: 'Temecula vacation rentals, answered', disclaimer: 'This is not legal advice.' },
  closing: {
    eyebrow: 'Your free income report', title: 'Wine Country. A higher standard.',
    body: 'Allura Homes is a boutique vacation rental manager in California, founded in 2013. For Temecula properties, we start with the form so your call begins with your numbers and your address. Then book a time. No pressure.',
    cardTitle: 'Two steps. No obligation.', hint: 'Report in 24–48 hours, up to 72 for complex homes.',
    labels: ['Step 1', 'Step 2'],
  },
  sources: [
    { label: 'City of Temecula Short-Term Rentals', href: 'https://temeculaca.gov/1241/Short-term-Rentals' },
    { label: 'Temecula Municipal Code § 17.34.010', href: 'https://ecode360.com/42694080' },
    { label: 'Riverside County Ordinance 927.3', href: 'https://rivcocob.org/sites/g/files/aldnop311/files/2026-09/927.3.pdf' },
    { label: 'Riverside County STR Program', href: 'https://planning.rctlma.org/short-term-rental-program' },
    { label: 'Riverside County TOT', href: 'https://countytreasurer.org/tax-collector/transient-occupancy-tax' },
  ],
  footer: { brand: 'ALLURA HOMES', copyright: 'Allura Homes' },
}

export const temeculaFAQs: FAQ[] = [
  { question: 'Can I run a vacation rental in Temecula?', paragraphs: ["It depends on your property's location. The City of Temecula prohibits short-term rentals (defined as less than 30 consecutive days) inside city limits. Rentals of 31 days or more are not considered short-term rentals under the city's municipal code. Homes in Temecula Valley Wine Country and other unincorporated Riverside County areas fall under Riverside County Ordinance 927.3, which requires a Short-Term Rental Certificate and 10% TOT. Tell us your address and we'll confirm what applies. This is not legal advice."] },
  { question: 'Does Allura manage Temecula vacation rentals?', paragraphs: [`Yes, for homes in unincorporated Riverside County where short-term rentals are allowed under county rules. We also manage furnished stays of 30+ nights inside city limits where permitted. ${HOME_COUNT_PHRASE_CAPITALIZED} managed like they are our own. We evaluate every home individually.`] },
  { question: 'What does Allura charge for Temecula properties?', paragraphs: ['Allura charges 20% of the accommodation fare guests pay for short-term stays in unincorporated areas, and from 15% for furnished stays of 31+ days. Supplies pass through at cost, with receipts.'] },
  { question: 'Can I rent my Temecula home for 31+ days?', paragraphs: ['Furnished stays of 31 days or more are not considered short-term rentals under Temecula Municipal Code § 17.34.010 and may be allowed in residential zones. These are furnished stays for travel nurses, corporate guests, insurance-displaced households, and relocating families, not 1-year leases. We evaluate every home individually. This is not legal advice.'] },
  { question: 'What is Temecula Valley Wine Country?', paragraphs: ['Temecula Valley Wine Country is the unincorporated area surrounding the City of Temecula, known for its boutique wineries, rolling vineyards, and hot-air balloon festivals. These properties fall under Riverside County rules, not City of Temecula rules.'] },
  { question: 'Does Allura handle Riverside County permits and TOT?', paragraphs: ['Yes. Allura handles Riverside County Short-Term Rental Certificate applications and renewals under Ordinance 927.3, and quarterly TOT filing (10% on stays of 30 days or less) with the Treasurer-Tax Collector for the homes we manage in unincorporated areas.'] },
  { question: 'Where does Allura manage homes?', paragraphs: ["Allura manages homes in San Diego, Temecula Valley Wine Country and surrounding unincorporated Riverside County areas, Palm Springs, Los Angeles, Ojai, Napa, and Oakland. Rules differ by city and county, so tell us where your home is and we'll tell you how it works there."] },
]

const organizationId = 'https://www.allurahomes.com/#organization'
const c = temeculaContent
export const temeculaStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': ['Organization', 'LocalBusiness'], '@id': organizationId, name: 'Allura Homes', url: 'https://www.allurahomes.com', description: `Boutique vacation rental management. ${HOME_COUNT_PHRASE_CAPITALIZED} managed like they are our own.`, foundingDate: '2013', telephone: PRIMARY_PHONE_E164, areaServed: [{ '@type': 'City', name: 'San Diego' }, { '@type': 'AdministrativeArea', name: 'Riverside County' }], sameAs: ['https://www.instagram.com/allurahomes', 'https://www.facebook.com/allurahomes.us', 'https://www.linkedin.com/company/82304816', AIRBNB_PROFILE_HREF] },
    { '@type': 'WebPage', '@id': `${c.seo.url}#webpage`, url: c.seo.url, name: c.seo.title, description: c.seo.description, dateModified: '2026-12-03', about: { '@id': organizationId }, primaryImageOfPage: { '@type': 'ImageObject', url: 'https://www.allurahomes.com/images/temecula/hero.jpg' }, speakable: { '@type': 'SpeakableSpecification', cssSelector: ["[data-speakable='answer-first']", "[data-speakable='answer-card']", 'h1'] } },
    { '@type': 'FAQPage', '@id': `${c.seo.url}#faq`, mainEntity: temeculaFAQs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.paragraphs.join(' ') + (faq.link ? ` ${faq.link.text}.` : '') } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: c.header.home, item: 'https://www.allurahomes.com/' }, { '@type': 'ListItem', position: 2, name: c.header.breadcrumb, item: c.seo.url }] },
    { '@type': 'Service', serviceType: 'Vacation rental property management', areaServed: { '@type': 'AdministrativeArea', name: 'Riverside County' }, provider: { '@id': organizationId } },
  ],
}
