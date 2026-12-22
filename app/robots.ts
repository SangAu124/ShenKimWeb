import type { MetadataRoute } from 'next'
import { portfolioContent } from '@/data/portfolio'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${portfolioContent.profileAssets.contact.website}/sitemap.xml`,
  }
}
