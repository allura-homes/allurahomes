import type { MetadataRoute } from 'next'
import { getPublishedPostsForSitemap } from '@/lib/wordpress/api'
import { METRO_AREAS } from '@/lib/metro-areas'
import { HOUSING_PARTNERS_PATH, SWITCH_PAGE_PATH } from '@/lib/site-config'
import { RETIRED_POST_REDIRECTS } from '@/lib/retired-posts'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.allurahomes.com'
  // Content revision dates from Git history, not deployment or request time.
  const contentRevision = '2026-10-01'
  const termsRevision = '2026-08-26'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: contentRevision,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/property-management`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}${SWITCH_PAGE_PATH}`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/free-income-report`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}${HOUSING_PARTNERS_PATH}`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/book-a-call`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/referrals`,
      lastModified: contentRevision,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: contentRevision,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-use`,
      lastModified: termsRevision,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  staticPages.push(
    { url: `${baseUrl}/san-diego-vacation-rental-management`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/san-diego-airbnb-income`, lastModified: new Date('2026-10-26'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/san-diego-airbnb-management-fees`, lastModified: new Date('2026-12-03'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/temecula-wine-country-vacation-rental-management`, lastModified: new Date('2026-12-03'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/stays`, lastModified: contentRevision, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/property-management/furnished-monthly-rentals`, lastModified: new Date('2026-10-27'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/solana-beach-vacation-rental-management`, lastModified: new Date('2026-10-29'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/del-mar-vacation-rental-management`, lastModified: new Date('2026-10-29'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/rancho-santa-fe-vacation-rental-management`, lastModified: new Date('2026-10-29'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/san-diego-county-vacation-rental-management`, lastModified: new Date('2026-10-29'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/top-san-diego-vacation-rental-managers`, lastModified: new Date('2026-11-13'), changeFrequency: 'monthly', priority: 0.85 },
  )

  // Metro area pages
  const metroPages: MetadataRoute.Sitemap = METRO_AREAS.map((metro) => ({
    url: `${baseUrl}/property-management/${metro.slug}`,
    lastModified: contentRevision,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const posts = await getPublishedPostsForSitemap().catch(() => [])
  const blogPages: MetadataRoute.Sitemap = posts.filter(post => !(`/${post.category}/${post.slug}` in RETIRED_POST_REDIRECTS)).map(post => ({
    url: `${baseUrl}/${post.category}/${post.slug}`,
    lastModified: post.modified.slice(0, 10),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  for (const category of ['hosting', 'regulations', 'ai']) {
    const dates = posts.filter(post => post.category === category).map(post => post.modified).sort()
    blogPages.push({
      url: `${baseUrl}/${category}`,
      lastModified: dates.at(-1)?.slice(0, 10) ?? contentRevision,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  return [...new Map([...staticPages, ...metroPages, ...blogPages].map(page => [page.url, page])).values()]
}
