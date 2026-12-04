import type { Metadata } from 'next'
import { ManagementPageLinks } from '@/components/sections/management-page-links'
import { SHARE_IMAGE, metaDescription } from '@/lib/seo'
import { feesContent as c, feesStructuredData } from './content'
import {
  FeesHero,
  FeesShortAnswer,
  FeesTable,
  FeesIncluded,
  FeesSeparate,
  FeesPlatformFees,
  FeesNetExample,
  FeesCompare,
  FeesMislead,
  FeesSanDiegoSpecifics,
  FeesSwitching,
  FeesProof,
  FeesFAQ,
  FeesClosing,
} from './sections'

export const metadata: Metadata = {
  title: { absolute: c.seo.title },
  description: metaDescription(c.seo.description),
  keywords: ['San Diego Airbnb management fees', 'vacation rental management fees San Diego', 'property management fees'],
  alternates: { canonical: c.seo.url },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: c.seo.url,
    siteName: 'Allura Homes',
    title: c.seo.title,
    description: metaDescription(c.seo.description),
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: c.seo.title,
    description: metaDescription(c.seo.description),
    images: [SHARE_IMAGE.url],
  },
}

export default function FeesPage() {
  return (
    <div className="font-sans text-foreground">
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-6 focus:py-3 focus:text-card-foreground">
        Skip to content
      </a>
      <div>
        <FeesHero />
        <FeesShortAnswer />
        <FeesTable />
        <FeesIncluded />
        <FeesSeparate />
        <FeesPlatformFees />
        <FeesNetExample />
        <FeesCompare />
        <FeesMislead />
        <FeesSanDiegoSpecifics />
        <FeesSwitching />
        <FeesProof />
        <FeesFAQ />
        <FeesClosing />
        <ManagementPageLinks current="fees" />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(feesStructuredData).replace(/</g, '\\u003c') }}
      />
    </div>
  )
}
