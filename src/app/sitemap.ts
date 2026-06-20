import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://transcendentalhealing.com'
  
  const routes = [
    '',
    '/about',
    '/services/addiction-recovery',
    '/services/ayurveda',
    '/services/tarot',
    '/services/yoga-breathwork',
    '/education',
    '/marketplace',
    '/podcast',
    '/contact',
    '/testimonials',
    '/book'
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
