/**
 * Internal Linking and Hub Management
 * Manages topical hubs and intelligent internal linking
 */

import type { Hub, HubKey, PageTemplate, SEOPage, RelatedLink, BreadcrumbItem } from '@/types/seo';
import { getBaseUrl } from './metadata';

// ═════════════════════════════════════════════════════════════════════════════
// HUB DEFINITIONS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * All content hubs for the site
 * Each hub is a topical cluster with related pages
 */
export const hubs: Record<HubKey, Hub> = {
  calculators: {
    key: 'calculators',
    title: 'E-commerce Calculators',
    description: 'Free calculators to analyze profitability, costs, and metrics for your online store. Make data-driven decisions with instant calculations.',
    slug: 'calculators',
    icon: '🧮',
    metadata: {
      title: 'Free E-commerce Calculators - Profit, ROI & More | EcomBrain',
      description: 'Free e-commerce calculators for profit margins, ROI, shipping costs, and more. Instant results to help you make smarter business decisions.',
      keywords: ['ecommerce calculator', 'profit calculator', 'roi calculator', 'shipping calculator', 'margin calculator'],
      canonicalUrl: `${getBaseUrl()}/calculators`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
    subcategories: [
      {
        title: 'Profitability',
        slug: 'profitability',
        description: 'Calculate profits, margins, and ROI',
        pageIds: [],
      },
      {
        title: 'Shipping & Logistics',
        slug: 'shipping',
        description: 'Shipping costs and delivery estimates',
        pageIds: [],
      },
      {
        title: 'Marketing & Ads',
        slug: 'marketing',
        description: 'Ad spend, ROAS, and customer acquisition',
        pageIds: [],
      },
    ],
  },

  guides: {
    key: 'guides',
    title: 'E-commerce Guides',
    description: 'Step-by-step guides to master e-commerce operations, marketing, and analytics. Learn from proven strategies and real-world examples.',
    slug: 'guides',
    icon: '📚',
    metadata: {
      title: 'E-commerce Guides - Learn & Grow Your Store | EcomBrain',
      description: 'Comprehensive guides for e-commerce success. Master analytics, marketing, operations, and growth strategies with step-by-step tutorials.',
      keywords: ['ecommerce guide', 'ecommerce tutorial', 'online store guide', 'ecommerce best practices', 'store setup'],
      canonicalUrl: `${getBaseUrl()}/guides`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
    subcategories: [
      {
        title: 'Getting Started',
        slug: 'getting-started',
        description: 'Launch your first store',
        pageIds: [],
      },
      {
        title: 'Analytics & Data',
        slug: 'analytics',
        description: 'Track and analyze performance',
        pageIds: [],
      },
      {
        title: 'Marketing & Growth',
        slug: 'marketing',
        description: 'Scale your store profitably',
        pageIds: [],
      },
    ],
  },

  integrations: {
    key: 'integrations',
    title: 'Integrations',
    description: 'Connect EcomBrain with your favorite e-commerce platforms, tools, and services. Sync data automatically and unlock powerful insights.',
    slug: 'integrations',
    icon: '🔌',
    metadata: {
      title: 'E-commerce Integrations - Connect Your Tools | EcomBrain',
      description: 'Connect EcomBrain with Shopify, WooCommerce, Amazon, and more. Sync your data automatically and get unified analytics across all platforms.',
      keywords: ['ecommerce integration', 'shopify integration', 'woocommerce integration', 'amazon integration', 'platform sync'],
      canonicalUrl: `${getBaseUrl()}/integrations`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
    subcategories: [
      {
        title: 'E-commerce Platforms',
        slug: 'platforms',
        description: 'Shopify, WooCommerce, Magento, and more',
        pageIds: [],
      },
      {
        title: 'Marketing Tools',
        slug: 'marketing',
        description: 'Google Ads, Facebook, email marketing',
        pageIds: [],
      },
      {
        title: 'Shipping & Fulfillment',
        slug: 'shipping',
        description: 'ShipStation, Printful, fulfillment centers',
        pageIds: [],
      },
    ],
  },

  comparisons: {
    key: 'comparisons',
    title: 'Product Comparisons',
    description: 'Compare EcomBrain with other e-commerce analytics platforms. See features, pricing, and find the best tool for your business.',
    slug: 'comparisons',
    icon: '⚖️',
    metadata: {
      title: 'EcomBrain Comparisons - Find the Best Analytics Tool',
      description: 'Compare EcomBrain vs competitors. Detailed feature comparisons, pricing analysis, and honest recommendations for e-commerce analytics.',
      keywords: ['ecombrain vs', 'analytics comparison', 'ecommerce tools comparison', 'best analytics platform', 'platform review'],
      canonicalUrl: `${getBaseUrl()}/comparisons`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
  },

  'use-cases': {
    key: 'use-cases',
    title: 'Use Cases',
    description: 'Real results from e-commerce businesses using EcomBrain. See how different industries and store sizes leverage our platform.',
    slug: 'use-cases',
    icon: '💼',
    metadata: {
      title: 'E-commerce Use Cases - Real Results | EcomBrain',
      description: 'See how e-commerce businesses use EcomBrain to increase profits, optimize marketing, and make better decisions. Real metrics, proven results.',
      keywords: ['ecommerce use case', 'success story', 'case study', 'results', 'testimonial'],
      canonicalUrl: `${getBaseUrl()}/use-cases`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
    subcategories: [
      {
        title: 'By Industry',
        slug: 'by-industry',
        description: 'Fashion, electronics, food, and more',
        pageIds: [],
      },
      {
        title: 'By Business Size',
        slug: 'by-size',
        description: 'Startups, SMBs, and enterprises',
        pageIds: [],
      },
    ],
  },

  blog: {
    key: 'blog',
    title: 'Blog',
    description: 'E-commerce insights, strategies, and news. Learn from industry experts and stay ahead of the curve.',
    slug: 'blog',
    icon: '✍️',
    metadata: {
      title: 'E-commerce Blog - Insights & Strategies | EcomBrain',
      description: 'Expert e-commerce insights, strategies, and best practices. Stay updated with the latest trends and grow your online store.',
      keywords: ['ecommerce blog', 'online store tips', 'ecommerce strategies', 'industry insights', 'ecommerce news'],
      canonicalUrl: `${getBaseUrl()}/blog`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      noIndex: false,
      noFollow: false,
    },
    pages: [],
    subcategories: [
      {
        title: 'Analytics & Data',
        slug: 'analytics',
        description: 'Data-driven insights and metrics',
        pageIds: [],
      },
      {
        title: 'Marketing',
        slug: 'marketing',
        description: 'Growth strategies and campaigns',
        pageIds: [],
      },
      {
        title: 'Operations',
        slug: 'operations',
        description: 'Fulfillment, inventory, and logistics',
        pageIds: [],
      },
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// HUB UTILITIES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Get hub for a specific template type
 */
export function getHubForTemplate(template: PageTemplate): Hub | null {
  const templateToHub: Record<PageTemplate, HubKey | null> = {
    calculator: 'calculators',
    guide: 'guides',
    'use-case': 'use-cases',
    integration: 'integrations',
    comparison: 'comparisons',
    blog: 'blog',
  };

  const hubKey = templateToHub[template];
  return hubKey ? hubs[hubKey] : null;
}

/**
 * Get hub by key
 */
export function getHub(key: HubKey): Hub {
  return hubs[key];
}

/**
 * Get all hubs
 */
export function getAllHubs(): Hub[] {
  return Object.values(hubs);
}

// ═════════════════════════════════════════════════════════════════════════════
// RELATED PAGES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Get related pages using intelligent matching
 * Prioritizes: same hub > similar keywords > same template > random
 */
export function getRelatedPages(
  currentSlug: string,
  pages: SEOPage[],
  limit: number = 3
): SEOPage[] {
  // Filter out current page
  const otherPages = pages.filter(page => page.slug !== currentSlug);

  if (otherPages.length === 0) {
    return [];
  }

  // Get current page details
  const currentPage = pages.find(page => page.slug === currentSlug);
  if (!currentPage) {
    return otherPages.slice(0, limit);
  }

  // Score each page by relevance
  const scored = otherPages.map(page => {
    let score = 0;

    // Same hub: +10 points
    if (page.hubKey && page.hubKey === currentPage.hubKey) {
      score += 10;
    }

    // Same template: +5 points
    if (page.template === currentPage.template) {
      score += 5;
    }

    // Keyword overlap: +1 point per shared keyword
    const currentKeywords = new Set(currentPage.metadata.keywords || []);
    const pageKeywords = page.metadata.keywords || [];
    const sharedKeywords = pageKeywords.filter(k => currentKeywords.has(k));
    score += sharedKeywords.length;

    // Higher priority pages: +2 points
    if (page.priority && page.priority > 5) {
      score += 2;
    }

    return { page, score };
  });

  // Sort by score (descending) and return top N
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(item => item.page);
}

/**
 * Convert SEOPage array to RelatedLink array
 */
export function pagesToRelatedLinks(pages: SEOPage[]): RelatedLink[] {
  const baseUrl = getBaseUrl();

  return pages.map(page => ({
    title: page.title,
    url: `${baseUrl}/${page.slug}`,
    description: page.description,
  }));
}

// ═════════════════════════════════════════════════════════════════════════════
// BREADCRUMBS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate breadcrumbs for a page
 * Format: Home > Hub > Page
 */
export function getBreadcrumbs(
  slug: string,
  pageTitle: string,
  hubKey?: HubKey
): BreadcrumbItem[] {
  const baseUrl = getBaseUrl();
  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Home',
      url: baseUrl,
    },
  ];

  // Add hub if available
  if (hubKey) {
    const hub = hubs[hubKey];
    breadcrumbs.push({
      label: hub.title,
      url: `${baseUrl}/${hub.slug}`,
    });
  }

  // Add current page (no URL for current page)
  breadcrumbs.push({
    label: pageTitle,
    url: `${baseUrl}/${slug}`,
  });

  return breadcrumbs;
}

/**
 * Generate breadcrumbs with subcategory
 * Format: Home > Hub > Subcategory > Page
 */
export function getBreadcrumbsWithSubcategory(
  slug: string,
  pageTitle: string,
  hubKey: HubKey,
  subcategorySlug: string
): BreadcrumbItem[] {
  const baseUrl = getBaseUrl();
  const hub = hubs[hubKey];
  const subcategory = hub.subcategories?.find(sub => sub.slug === subcategorySlug);

  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Home',
      url: baseUrl,
    },
    {
      label: hub.title,
      url: `${baseUrl}/${hub.slug}`,
    },
  ];

  if (subcategory) {
    breadcrumbs.push({
      label: subcategory.title,
      url: `${baseUrl}/${hub.slug}/${subcategory.slug}`,
    });
  }

  breadcrumbs.push({
    label: pageTitle,
    url: `${baseUrl}/${slug}`,
  });

  return breadcrumbs;
}

// ═════════════════════════════════════════════════════════════════════════════
// INTERNAL LINKING PATTERNS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Get contextual internal links for a page
 * Returns links that should be embedded in content
 */
export function getContextualLinks(
  currentPage: SEOPage,
  allPages: SEOPage[],
  context: 'intro' | 'body' | 'conclusion'
): RelatedLink[] {
  const baseUrl = getBaseUrl();

  // Intro: Link to related calculators and guides
  if (context === 'intro') {
    const related = allPages.filter(page =>
      (page.template === 'calculator' || page.template === 'guide') &&
      page.hubKey === currentPage.hubKey &&
      page.slug !== currentPage.slug
    );
    return pagesToRelatedLinks(related.slice(0, 2));
  }

  // Body: Link to complementary content
  if (context === 'body') {
    const related = getRelatedPages(currentPage.slug, allPages, 3);
    return pagesToRelatedLinks(related);
  }

  // Conclusion: Link to next steps and use cases
  if (context === 'conclusion') {
    const nextSteps = allPages.filter(page =>
      (page.template === 'use-case' || page.template === 'integration') &&
      page.slug !== currentPage.slug
    );
    return pagesToRelatedLinks(nextSteps.slice(0, 2));
  }

  return [];
}

/**
 * Get hub page links for navigation
 */
export function getHubNavigation(): Array<{
  label: string;
  url: string;
  icon: string;
}> {
  const baseUrl = getBaseUrl();

  return getAllHubs().map(hub => ({
    label: hub.title,
    url: `${baseUrl}/${hub.slug}`,
    icon: hub.icon || '📄',
  }));
}

// ═════════════════════════════════════════════════════════════════════════════
// SITEMAP UTILITIES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate sitemap priority for a page
 * Based on template type and priority value
 */
export function getSitemapPriority(page: SEOPage): number {
  // Use explicit priority if set
  if (page.priority !== undefined) {
    return Math.min(1.0, Math.max(0.1, page.priority / 10));
  }

  // Default priorities by template
  const priorities: Record<PageTemplate, number> = {
    calculator: 0.8,
    guide: 0.7,
    'use-case': 0.6,
    integration: 0.7,
    comparison: 0.6,
    blog: 0.5,
  };

  return priorities[page.template] || 0.5;
}

/**
 * Generate sitemap change frequency for a page
 */
export function getSitemapChangeFreq(template: PageTemplate): string {
  const frequencies: Record<PageTemplate, string> = {
    calculator: 'monthly',
    guide: 'monthly',
    'use-case': 'monthly',
    integration: 'weekly',
    comparison: 'weekly',
    blog: 'weekly',
  };

  return frequencies[template] || 'monthly';
}
