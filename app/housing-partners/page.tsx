import type { Metadata } from 'next'
import { SHARE_IMAGE, metaDescription } from '@/lib/seo'
import { PRIMARY_PHONE_E164 } from '@/lib/site-config'
import { HousingPartnersContent, housingPartnersSeo as seo } from './content'

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: metaDescription(seo.description),
  keywords: ['housing partners', 'Allura Homes housing partners', 'furnished 30+ night homes'],
  alternates: { canonical: seo.url },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: seo.url,
    siteName: 'Allura Homes',
    title: seo.title,
    description: metaDescription(seo.description),
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: metaDescription(seo.description),
    images: [SHARE_IMAGE.url],
  },
}

const organizationId = 'https://www.allurahomes.com/#organization'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Allura Homes',
      url: 'https://www.allurahomes.com',
      foundingDate: '2013',
      telephone: PRIMARY_PHONE_E164,
      email: 'support@allurahomes.com',
      areaServed: { '@type': 'City', name: 'San Diego' },
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.url}#webpage`,
      url: seo.url,
      name: seo.title,
      description: seo.description,
      dateModified: '2026-12-17',
      about: { '@id': organizationId },
      isPartOf: { '@type': 'WebSite', name: 'Allura Homes', url: 'https://www.allurahomes.com' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.allurahomes.com/' },
        { '@type': 'ListItem', position: 2, name: 'Housing Partners', item: seo.url },
      ],
    },
  ],
}

export default function HousingPartnersPage() {
  return (
    <>
      <HousingPartnersContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
