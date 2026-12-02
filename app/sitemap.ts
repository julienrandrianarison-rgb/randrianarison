import type { MetadataRoute } from 'next'
import { getAvailableProducts } from '@/lib/catalog'
import { SITE } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAvailableProducts()
  const staticRoutes = ['', '/buches', '/conditions-generales', '/confidentialite']

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path}`,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.7,
    })),
    ...products.map((product) => ({
      url: `${SITE.url}/buches/${product.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
