import type { Metadata } from 'next'
import { ManagementPageLinks } from '@/components/sections/management-page-links'
import { SHARE_IMAGE, metaDescription } from '@/lib/seo'
import { temeculaContent as c, temeculaStructuredData } from './content'
import { TemeculaHero, TemeculaAnswerFirst, TemeculaRegulations, TemeculaServices, TemeculaHomes, TemeculaFees, TemeculaFAQ, TemeculaClosing } from './sections'

export const metadata: Metadata = {
  title: { absolute: c.seo.title },
  description: metaDescription(c.seo.description),
  keywords: ['Temecula vacation rental management', 'Temecula Wine Country rentals', 'Riverside County vacation rental', 'Temecula property management'],
  alternates: { canonical: c.seo.url },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website', url: c.seo.url, siteName: 'Allura Homes', title: c.seo.title, description: metaDescription(c.seo.description),
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: c.seo.title, description: metaDescription(c.seo.description), images: [SHARE_IMAGE.url] },
}

export default function TemeculaManagementPage() {
  return <div className="font-sans text-foreground">
    <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-6 focus:py-3 focus:text-card-foreground">Skip to content</a>
    <div>
      <TemeculaHero />
      <TemeculaAnswerFirst />
      <TemeculaRegulations />
      <TemeculaServices />
      <TemeculaHomes />
      <TemeculaFees />
      <TemeculaFAQ />
      <TemeculaClosing />
      <ManagementPageLinks current="temecula" />
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(temeculaStructuredData).replace(/</g, '\\u003c') }} />
  </div>
}
