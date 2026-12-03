import { AIRBNB_PROFILE_HREF, MARKETS, PRIMARY_PHONE_E164 } from '@/lib/site-config'

export type ContentItem = { title: string; body: string }
export type FAQ = { question: string; paragraphs: string[]; link?: { text: string; href: string } }

export const feesContent = {
  seo: {
    title: 'San Diego Airbnb Management Fees: What 20% Includes',
    description: "Our fees in plain terms: 20% for short-term stays, from 15% for 30+ nights, supplies at cost. See what's included and what owners pay separately.",
    url: 'https://www.allurahomes.com/san-diego-airbnb-management-fees',
  },
  header: { brand: 'ALLURA', brandAccent: 'HOMES', home: 'Home', breadcrumb: 'San Diego Airbnb Management Fees' },
  cta: { primary: 'Get My Free Income Report', secondary: 'Book a 30-Minute Call' },
  hero: {
    eyebrow: 'Updated December 2026 · By Mike Corrales',
    title: "San Diego Airbnb Property Management: What's Included, Line by Line",
  },
  shortAnswer: {
    eyebrow: 'The short answer',
    body: [
      "Allura Homes is a boutique San Diego manager since 2013. We charge 20% of the accommodation fare the guest pays for short-term stays, and from 15% for furnished stays of 30+ nights. Supplies, maintenance, and repairs are billed at cost, with receipts. Cleaning fees are paid by guests and passed to cleaners at the same amount. Here's everything that fee includes.",
      "The useful comparison is what the fee covers, and what is billed separately.",
    ],
    disclaimer: "We're a San Diego manager. This page explains our fees and the questions to ask any manager, including us.",
  },
  fees: {
    eyebrow: 'Fees',
    headers: ['Item', 'What you pay'],
    rows: [
      ['Short-term stays', '20% of the accommodation fare the guest pays, before channel fees'],
      ['Furnished stays of 30+ nights', 'From 15%'],
      ['Supplies', 'At cost. No markup. Receipts with your monthly statement.'],
    ],
    footer: 'We evaluate every home before we take it on.',
  },
  included: {
    eyebrow: "What's included",
    description: 'The management fee covers these services.',
    headers: ['Service', 'Included'],
    rows: [
      ['Daily dynamic pricing, with a human revenue manager', 'Yes'],
      ['Listing copy and professional photography', 'Yes'],
      ['Distribution across Airbnb, Vrbo, Booking.com, Google Vacation Rentals, and direct booking', 'Yes'],
      ['Guest screening and messaging, 24/7', 'Yes. Average response time under 5 minutes.'],
      ["Your local contact", "Yes. Allura can be the home's local contact."],
      ['Turnover cleaning', 'Coordination included. The cleaning fee is paid by the guest and passed to the cleaner at the same amount.'],
      ['Repairs and preventative upkeep', 'Coordination included. Billed at cost, with receipts. No markup.'],
      ['Permit and license paperwork', 'Yes'],
      ['TOT collection and remittance', 'Yes, at face value'],
      ['STRO quarterly reports (City of San Diego, current rules)', 'Allura files them for the homes we manage'],
      ['Owner statements and portal', 'Statements arrive by the 10th of the following month, with a real-time owner portal, monthly check-ins, and quarterly reviews'],
      ['Furnishing, design, and staging', 'Yes, as a management service'],
      ['Owner agreement', 'Month-to-month. Mutual 30-day written notice. No termination fee.'],
    ],
  },
  separate: {
    eyebrow: 'What owners pay separately',
    description: 'These sit outside the management fee. None of them is marked up by Allura.',
    items: [
      { title: 'Supplies', body: 'Billed at cost, with receipts on the monthly statement.' },
      { title: 'Maintenance and repairs', body: 'Billed at cost, with receipts.' },
      { title: 'Turnover cleaning', body: 'Paid by the guest and passed to the cleaner at the same amount.' },
      { title: 'Booking-site channel fees', body: "Covered by a nightly-rate markup in the listed rate, which the guest pays. Allura's 20% is calculated on the accommodation fare before those channel fees. The exact markup is set per listing." },
      { title: 'Tourist tax (TOT)', body: 'Collected from guests and remitted at face value.' },
      { title: "The home's own operating costs", body: 'Utilities, insurance, and City license or permit fees, at the amounts charged by those providers or the City.' },
    ] satisfies ContentItem[],
  },
  platformFees: {
    eyebrow: 'Platform fees owners see',
    title: 'What Airbnb and Vrbo take from hosts',
    body: [
      "When guests book on Airbnb or Vrbo, the platform takes a commission from the host's payout. These fees are separate from the property management fee.",
      "Allura builds a nightly-rate markup into the listed rate to offset these platform fees, so they're paid by the guest's rate, not deducted from your base income. Here's how the platform fees work:",
    ],
    items: [
      {
        title: 'Airbnb host-only fee: 15.5%',
        body: "Airbnb's single host-only fee is 15.5% of the booking subtotal, deducted from the host's payout. This fee is mandatory for hosts using property-management software and applies to most professional managers. Source: Airbnb Help Center, 'Service fees for Hosts'.",
        source: { label: 'Airbnb Help Center', href: 'https://www.airbnb.com/help/article/1857' },
      },
      {
        title: 'Vrbo pay-per-booking fee: 12%',
        body: "Vrbo's pay-per-booking commission is 12% of the rental amount plus any additional fees the owner charges (excluding taxes). Some regions may see fees up to 15%. This is the most common model for professional vacation rental managers. Source: Vrbo Help, 'Understanding service fees'.",
        source: { label: 'Vrbo Help', href: 'https://help.vrbo.com/articles/FAQ-What-are-the-fees-for-hosts' },
      },
    ] satisfies { title: string; body: string; source: { label: string; href: string } }[],
    disclaimer: "These are the platform fees Airbnb and Vrbo charge hosts. Allura's management fee (20% for short-term stays) is separate and charged on the accommodation fare before channel fees.",
  },
  netExample: {
    eyebrow: 'What you actually net',
    title: 'A worked example: short-term stays in San Diego',
    disclaimer: 'Illustrative only. This is not a forecast or a guarantee. These figures come from our San Diego Airbnb income guide, which shows the full math. Your home's numbers will differ.',
    intro: "Here's what a San Diego home running short-term stays all year might net, using published market averages and typical operating costs:",
    example: [
      { label: 'Accommodation fare (gross)', value: '$90,981', note: '241 booked nights at $377.51 listed rate (66% occupancy at AirDNA's $319 average base, marked up 18.3% to offset Airbnb's 15.5% fee)' },
      { label: 'Allura management (20%)', value: '−$18,196', note: 'Charged on accommodation fare before channel fees' },
      { label: 'Channel fees (Airbnb 15.5%)', value: '−$14,102', note: 'Covered by the markup in the listed rate, paid by guests' },
      { label: 'Utilities (incl. trash)', value: '−$3,600', note: '$300/month example input' },
      { label: 'City STRO license (Tier 3)', value: '−$585/yr', note: '$41 application + $1,129 license every 2 years, annualized' },
      { label: 'Insurance', value: '−$3,000', note: 'Illustrative; published estimates for CA short-term rentals: $1,800–$3,500/yr' },
      { label: 'General maintenance', value: '−$1,800', note: '$150/month illustrative default for routine upkeep' },
      { label: 'Net to owner, before mortgage and property tax', value: '$49,698', strong: true },
    ],
    blendedNote: "A blended calendar—nightly stays in peak season plus furnished 30+ night stays in slow months—can net $51,818 in this example. See the full worked comparison in our San Diego Airbnb income guide.",
    incomeGuideLink: '/san-diego-airbnb-income',
    incomeGuideLinkText: 'San Diego Airbnb income guide',
    sources: [
      { label: 'AirDNA San Diego market overview', href: 'https://www.airdna.co/vacation-rental-data/app/us/california/san-diego/overview' },
      { label: 'City of San Diego STRO fees', href: 'https://www.sandiego.gov/treasurer/short-term-residential-occupancy' },
    ],
  },
  compare: {
    eyebrow: 'How to compare San Diego managers',
    title: 'Ask every manager the same seven questions, in writing:',
    questions: [
      'Is the fee published?',
      'What is the percentage charged on? (The accommodation fare the guest pays, or some other figure?)',
      'Are supplies, cleaning, or maintenance marked up?',
      'Who files the STRO reports, and who remits TOT?',
      'How many homes does the team manage?',
      'When do statements arrive, and do they include receipts?',
      'How do you leave?',
    ],
  },
  mislead: {
    eyebrow: 'Why headline fees mislead',
    body: 'A low headline rate can leave out services or add markups elsewhere. Compare what each fee covers, and what is billed separately.',
  },
  sanDiegoSpecifics: {
    eyebrow: 'San Diego specifics',
    body: [
      "In the City of San Diego, the STRO license belongs to the Host, usually the owner, and it cannot be transferred. A property manager can be the local contact. Under current City rules, Allura files the STRO quarterly reports for the homes we manage, and collects and remits TOT. Contact the City to confirm your license details. See our San Diego regulations guide. This is not legal advice. The rules described apply to the City of San Diego only.",
    ],
    regulationsLink: '/regulations/san-diego-california',
  },
  switching: {
    eyebrow: 'If you already have a manager',
    body: "Unhappy with your current manager? Read how switching works. To see your home's numbers, start with a free income report.",
    switchLink: '/property-management/switch-property-managers-san-diego',
    switchLinkText: 'how switching works',
    incomeReportLinkText: 'free income report',
  },
  proof: {
    eyebrow: 'Proof',
    items: ['Since 2013', 'Fewer than two dozen homes', 'Airbnb Superhost', 'Vrbo Premier Host', '4.9-star rating in 2025'],
  },
  closing: {
    eyebrow: 'Get started',
    title: 'Your home. Your numbers. No obligation.',
  },
  sources: [
    { label: 'City of San Diego STRO', href: 'https://www.sandiego.gov/treasurer/short-term-residential-occupancy' },
    { label: 'City of San Diego TOT', href: 'https://www.sandiego.gov/treasurer/taxesfees/tot' },
  ],
  footer: { brand: 'ALLURA HOMES', copyright: 'Allura Homes' },
}

export const feesFAQs: FAQ[] = [
  {
    question: 'What do San Diego vacation rental managers charge?',
    paragraphs: [
      'Fees vary by model, and a lower headline rate can leave out services or add markups elsewhere. Compare what each fee covers and what is billed separately. Allura charges 20% of the accommodation fare the guest pays for short-term stays, and from 15% for furnished stays of 30+ nights, with supplies at cost.',
    ],
  },
  {
    question: 'How much does Airbnb take from hosts?',
    paragraphs: [
      "Airbnb's single host-only fee is 15.5% of the booking subtotal, deducted from the host's payout. This fee is mandatory for hosts using property-management software. Allura adds a nightly-rate markup to offset this fee, so it's paid by the guest's rate, not deducted from your base income. Source: Airbnb Help Center.",
    ],
  },
  {
    question: 'How much does Vrbo charge?',
    paragraphs: [
      "Vrbo's pay-per-booking commission is 12% of the rental amount plus additional fees the owner charges (excluding taxes). Some regions may see fees up to 15%. This is the most common model for professional vacation rental managers. Source: Vrbo Help.",
    ],
  },
  {
    question: 'What will I actually net?',
    paragraphs: [
      'Take the accommodation fare, then subtract management, channel fees, utilities, license, insurance and maintenance. Our worked example above shows a San Diego home netting $49,698 running short-term stays all year, or $51,818 with a blended calendar (nightly stays in peak season plus furnished 30+ night stays in slow months). Your home's number depends on its location, size, license and season.',
    ],
  },
  {
    question: 'What is included in Airbnb property management in San Diego?',
    paragraphs: [
      "At Allura, the fee covers daily pricing and revenue management, listing and photography, distribution, guest screening and messaging, cleaning and maintenance coordination, permit and license paperwork, TOT collection and remittance, STRO quarterly reports for the homes we manage, and owner statements that arrive by the 10th. We charge 20% of the accommodation fare the guest pays for short-term stays, and from 15% for furnished stays of 30+ nights. Cleaning fees are paid by guests and passed to cleaners at the same amount. Supplies, maintenance, and repairs are billed at cost, with receipts.",
    ],
  },
  {
    question: 'Does Allura mark up supplies, cleaning, or maintenance?',
    paragraphs: [
      'No. Supplies, maintenance, and repairs are billed at cost, with receipts on the monthly statement. Cleaning fees are paid by guests and passed to cleaners at the same amount.',
    ],
  },
  {
    question: 'What is the accommodation fare?',
    paragraphs: [
      "It is the nightly-rate portion the guest pays for the stay. Allura's 20% short-term fee is calculated on the accommodation fare the guest pays, before channel fees. The nightly-rate markup that covers booking-site channel fees is paid by the guest in the listed rate. The exact markup is set per listing.",
    ],
  },
  {
    question: 'Who files the STRO quarterly reports and remits TOT in San Diego?',
    paragraphs: [
      'The City of San Diego STRO license belongs to the Host, usually the owner, and cannot be transferred. Under current City rules, Allura files the STRO quarterly reports for the homes we manage, and collects and remits TOT at face value. Allura can be the local contact. This is not legal advice.',
    ],
  },
  {
    question: "Can I leave if it isn't working?",
    paragraphs: [
      "Yes. Allura's owner agreement is month-to-month. Either the owner or Allura may end it with 30 days' written notice. No termination fee applies.",
    ],
  },
  {
    question: 'How do I choose a San Diego Airbnb property manager?',
    paragraphs: [
      'Ask every manager the same questions: published fees, what the fee includes, what is billed separately, markups, portfolio size, STRO and TOT handling, statement timing, and exit terms. Compare the answers in writing.',
    ],
  },
]

const organizationId = 'https://www.allurahomes.com/#organization'
const c = feesContent
export const feesStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': organizationId,
      name: 'Allura Homes',
      url: 'https://www.allurahomes.com',
      description: 'Boutique vacation rental management in San Diego. Fewer than two dozen homes managed like they are our own.',
      foundingDate: '2013',
      telephone: PRIMARY_PHONE_E164,
      areaServed: MARKETS.map(name => ({ '@type': 'City', name })),
      sameAs: ['https://www.instagram.com/allurahomes', 'https://www.facebook.com/allurahomes.us', 'https://www.linkedin.com/company/82304816', AIRBNB_PROFILE_HREF],
    },
    {
      '@type': 'WebPage',
      '@id': `${c.seo.url}#webpage`,
      url: c.seo.url,
      name: c.seo.title,
      description: c.seo.description,
      dateModified: '2026-12-03',
      about: { '@id': organizationId },
      author: {
        '@type': 'Person',
        name: 'Mike Corrales',
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: 'https://www.allurahomes.com/images/boutique/hero.jpg',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${c.seo.url}#faq`,
      mainEntity: feesFAQs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.paragraphs.join(' ') + (faq.link ? ` ${faq.link.text}.` : ''),
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.header.home, item: 'https://www.allurahomes.com/' },
        { '@type': 'ListItem', position: 2, name: 'San Diego Vacation Rental Management', item: 'https://www.allurahomes.com/san-diego-vacation-rental-management' },
        { '@type': 'ListItem', position: 3, name: c.header.breadcrumb, item: c.seo.url },
      ],
    },
  ],
}
