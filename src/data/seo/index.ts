// Export all SEO data for EcomBrain pSEO implementation

import type { SEOPage } from '@/types/seo'

// Tools (50 calculators)
export { tools } from './tools'

// Guides (100 guides split across 4 files)
import { productResearchGuides } from './guides-product-research'
import { advertisingGuides } from './guides-advertising'
import { operationsGuides } from './guides-operations'
import { marketingGuides } from './guides-marketing'

export { productResearchGuides, advertisingGuides, operationsGuides, marketingGuides }

// Use Cases (80 use cases split across 4 files)
import { useCasesProductNiches1 } from './use-cases-product-niches-1'
import { productNichesUseCases2 } from './use-cases-product-niches-2'
import { businessModelUseCases } from './use-cases-business-models'
import { useCasesMarketsCustomers } from './use-cases-markets-customers'

export { useCasesProductNiches1 as productNichesUseCases1, productNichesUseCases2, businessModelUseCases as businessModelsUseCases, useCasesMarketsCustomers as marketsCustomersUseCases }

// Integrations (30 integration guides)
export { integrations } from './integrations'

// Comparisons (20 competitor comparisons)
export { comparisons } from './comparisons'

// Blog (50 blog posts split across 2 files)
import { blogPosts1 } from './blog-1'
import { blogPosts2 } from './blog-2'

export { blogPosts1, blogPosts2 }

// Combined exports for convenience
// Cast all guide/use-case arrays to a common type to avoid union type issues in consumers
export const allGuides: Partial<SEOPage>[] = [
  ...productResearchGuides,
  ...(advertisingGuides as Partial<SEOPage>[]),
  ...(operationsGuides as unknown as Partial<SEOPage>[]),
  ...(marketingGuides as Partial<SEOPage>[]),
]

export const allUseCases: Partial<SEOPage>[] = [
  ...useCasesProductNiches1,
  ...(productNichesUseCases2 as unknown as Partial<SEOPage>[]),
  ...(businessModelUseCases as unknown as Partial<SEOPage>[]),
  ...(useCasesMarketsCustomers as unknown as Partial<SEOPage>[]),
]

export const allBlogPosts = [
  ...blogPosts1,
  ...blogPosts2,
]

// Total page count
export const seoPageCounts = {
  tools: 50,
  guides: 100,
  useCases: 80,
  integrations: 30,
  comparisons: 20,
  blog: 50,
  total: 330,
}
