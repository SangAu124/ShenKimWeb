import type { MetadataRoute } from 'next'
import { portfolioContent, studioContent } from '@/data/portfolio'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const { website } = portfolioContent.profileAssets.contact
  return ['/', ...studioContent.works.map((work) => `/work/${work.slug}/`), '/terminal/'].map((path) => ({
    url: `${website}${path}`,
  }))
}
