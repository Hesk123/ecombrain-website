import { MetadataRoute } from 'next'
import {
  tools,
  allGuides,
  allUseCases,
  integrations,
  comparisons,
  allBlogPosts,
} from '@/data/seo'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://ecombrain.io'

export default function sitemap(): MetadataRoute.Sitemap {
  // Homepage
  const homepage: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ]

  // Hub pages (6 total)
  const hubPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/use-cases`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/integrations`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/comparisons`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]

  // Tools pages (50 calculators)
  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Guide pages (100 guides)
  const guidePages: MetadataRoute.Sitemap = allGuides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Use case pages (80 use cases)
  const useCasePages: MetadataRoute.Sitemap = allUseCases.map((useCase) => ({
    url: `${BASE_URL}/use-cases/${useCase.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Integration pages (30 integrations)
  const integrationPages: MetadataRoute.Sitemap = integrations.map((integration) => ({
    url: `${BASE_URL}/integrations/${integration.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Comparison pages (20 comparisons)
  const comparisonPages: MetadataRoute.Sitemap = comparisons.map((comparison) => ({
    url: `${BASE_URL}/comparisons/${comparison.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Blog pages (50 blog posts)
  const blogPages: MetadataRoute.Sitemap = allBlogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  // Combine all sitemap entries
  return [
    ...homepage,
    ...hubPages,
    ...toolPages,
    ...guidePages,
    ...useCasePages,
    ...integrationPages,
    ...comparisonPages,
    ...blogPages,
  ]
}
