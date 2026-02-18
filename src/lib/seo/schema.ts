/**
 * Schema.org Structured Data Builders
 * Generates JSON-LD structured data for SEO
 */

import type { StructuredData, FAQItem, BreadcrumbItem, GuideStep } from '@/types/seo';
import { getBaseUrl } from './metadata';

// ═════════════════════════════════════════════════════════════════════════════
// BASE SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate Organization schema (use on homepage and key pages)
 */
export function generateOrganizationSchema(): StructuredData {
  const baseUrl = getBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EcomBrain',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description: 'AI-powered analytics and insights platform for e-commerce businesses',
    sameAs: [
      'https://twitter.com/ecombrain',
      'https://linkedin.com/company/ecombrain',
      'https://facebook.com/ecombrain',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@ecombrain.com',
      availableLanguage: ['English', 'Polish'],
    },
  };
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.url,
    })),
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// CALCULATOR SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate SoftwareApplication schema for calculator pages
 */
export function generateSoftwareApplicationSchema(
  name: string,
  description: string,
  url: string,
  screenshot?: string
): StructuredData {
  const baseUrl = getBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${name} Calculator`,
    description,
    url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    screenshot: screenshot || `${baseUrl}/og-image.png`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '127',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// GUIDE SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate HowTo schema for guide pages
 */
export function generateHowToSchema(
  name: string,
  description: string,
  steps: GuideStep[],
  estimatedTime?: string,
  image?: string
): StructuredData {
  const baseUrl = getBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    image: image || `${baseUrl}/og-image.png`,
    ...(estimatedTime && {
      totalTime: estimatedTime,
    }),
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: typeof step === 'string' ? `Step ${index + 1}` : step.title,
      text: typeof step === 'string' ? step : step.description,
      ...((typeof step !== 'string' && step.image) && {
        image: step.image,
      }),
      ...((typeof step !== 'string' && step.substeps && step.substeps.length > 0) && {
        itemListElement: step.substeps.map((substep, subIndex) => ({
          '@type': 'HowToDirection',
          position: subIndex + 1,
          text: substep.description,
        })),
      }),
    })),
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// FAQ SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate FAQPage schema
 */
export function generateFAQSchema(faqs: FAQItem[], url: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
    url,
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// BLOG/ARTICLE SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate BlogPosting schema for blog posts
 */
export function generateBlogPostingSchema(
  title: string,
  description: string,
  url: string,
  author: {
    name: string;
    url?: string;
  },
  publishDate: string,
  updatedDate?: string,
  image?: string,
  keywords?: string[]
): StructuredData {
  const baseUrl = getBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    datePublished: publishDate,
    ...(updatedDate && {
      dateModified: updatedDate,
    }),
    author: {
      '@type': 'Person',
      name: author.name,
      ...(author.url && {
        url: author.url,
      }),
    },
    publisher: {
      '@type': 'Organization',
      name: 'EcomBrain',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    image: image || `${baseUrl}/og-image.png`,
    ...(keywords && keywords.length > 0 && {
      keywords: keywords.join(', '),
    }),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

/**
 * Generate Article schema (alternative to BlogPosting)
 */
export function generateArticleSchema(
  title: string,
  description: string,
  url: string,
  author: {
    name: string;
    url?: string;
  },
  publishDate: string,
  updatedDate?: string,
  image?: string
): StructuredData {
  const baseUrl = getBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished: publishDate,
    ...(updatedDate && {
      dateModified: updatedDate,
    }),
    author: {
      '@type': 'Person',
      name: author.name,
      ...(author.url && {
        url: author.url,
      }),
    },
    publisher: {
      '@type': 'Organization',
      name: 'EcomBrain',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    image: image || `${baseUrl}/og-image.png`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// PRODUCT/COMPARISON SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate Product schema for comparison pages
 */
export function generateProductSchema(
  name: string,
  description: string,
  url: string,
  image?: string,
  offers?: {
    price: string;
    priceCurrency: string;
    availability?: string;
  }
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    url,
    ...(image && {
      image,
    }),
    brand: {
      '@type': 'Brand',
      name: 'EcomBrain',
    },
    ...(offers && {
      offers: {
        '@type': 'Offer',
        price: offers.price,
        priceCurrency: offers.priceCurrency,
        availability: offers.availability || 'https://schema.org/InStock',
        url,
      },
    }),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '127',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// HUB/COLLECTION SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate CollectionPage schema for hub pages
 */
export function generateCollectionSchema(
  name: string,
  description: string,
  url: string,
  items: Array<{
    name: string;
    url: string;
    description?: string;
  }>
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    hasPart: items.map(item => ({
      '@type': 'WebPage',
      name: item.name,
      url: item.url,
      ...(item.description && {
        description: item.description,
      }),
    })),
  };
}

/**
 * Generate ItemList schema for hub pages (alternative to CollectionPage)
 */
export function generateItemListSchema(
  name: string,
  description: string,
  items: Array<{
    name: string;
    url: string;
    description?: string;
    image?: string;
  }>
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
      ...(item.description && {
        description: item.description,
      }),
      ...(item.image && {
        image: item.image,
      }),
    })),
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// COMBINED SCHEMAS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Combine multiple schemas into an array for insertion into page
 */
export function combineSchemas(...schemas: StructuredData[]): StructuredData[] {
  return schemas;
}

/**
 * Convert schema object to JSON-LD script tag content
 */
export function schemaToJsonLd(schema: StructuredData | StructuredData[]): string {
  return JSON.stringify(schema, null, 2);
}

// ═════════════════════════════════════════════════════════════════════════════
// VALIDATION HELPERS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Validate schema structure (basic checks)
 */
export function validateSchema(schema: StructuredData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!schema['@context']) {
    errors.push('Missing @context');
  }

  if (!schema['@type']) {
    errors.push('Missing @type');
  }

  if (schema['@context'] !== 'https://schema.org') {
    errors.push('Invalid @context. Must be "https://schema.org"');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
