/**
 * SEO Metadata Generation Utilities
 * Generates Next.js Metadata objects with optimized SEO patterns
 */

import type { Metadata } from 'next';
import type { MetadataConfig, PageTemplate } from '@/types/seo';

// ═════════════════════════════════════════════════════════════════════════════
// BASE URL CONFIGURATION
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Get base URL from environment or default
 */
export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return 'https://ecombrain.io';
}

// ═════════════════════════════════════════════════════════════════════════════
// TITLE PATTERNS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Title patterns optimized for each template type
 * Format: Primary keyword + Value proposition + Brand
 */
export const titlePatterns: Record<PageTemplate, (name: string) => string> = {
  calculator: (name: string) =>
    `${name} Calculator - Free E-commerce Tool | EcomBrain`,

  guide: (name: string) =>
    `${name} - Complete Guide for E-commerce | EcomBrain`,

  'use-case': (name: string) =>
    `${name} Use Case - Real Results | EcomBrain`,

  integration: (name: string) =>
    `${name} Integration - Connect Your Store | EcomBrain`,

  comparison: (name: string) =>
    `EcomBrain vs ${name} - Feature Comparison 2024`,

  blog: (name: string) =>
    `${name} | EcomBrain Blog`,
};

// ═════════════════════════════════════════════════════════════════════════════
// DESCRIPTION PATTERNS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Description patterns with benefit-focused copy
 * Format: Benefit + Feature + CTA
 */
export const descriptionPatterns: Record<PageTemplate, (name: string) => string> = {
  calculator: (name: string) =>
    `Calculate ${name.toLowerCase()} instantly with our free tool. Get accurate results, save time, and make data-driven decisions for your e-commerce business.`,

  guide: (name: string) =>
    `Learn ${name.toLowerCase()} with our step-by-step guide. Proven strategies, actionable tips, and real examples from successful e-commerce stores.`,

  'use-case': (name: string) =>
    `See how ${name.toLowerCase()} with EcomBrain. Real results, metrics, and insights from e-commerce businesses using our platform.`,

  integration: (name: string) =>
    `Connect ${name} to EcomBrain in minutes. Sync your data, automate workflows, and unlock powerful analytics for your e-commerce store.`,

  comparison: (name: string) =>
    `Compare EcomBrain vs ${name}. Detailed feature comparison, pricing analysis, and recommendations to help you choose the best e-commerce analytics platform.`,

  blog: (name: string) =>
    `${name} - Expert insights, strategies, and best practices for e-commerce success. Learn from industry leaders and grow your online store.`,
};

// ═════════════════════════════════════════════════════════════════════════════
// METADATA GENERATION
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate complete Next.js Metadata object from config
 */
export function generatePageMetadata(config: MetadataConfig): Metadata {
  const baseUrl = getBaseUrl();
  const canonicalUrl = config.canonicalUrl || baseUrl;

  const metadata: Metadata = {
    title: config.title,
    description: config.description,

    // Keywords (if provided)
    ...(config.keywords && config.keywords.length > 0 && {
      keywords: config.keywords,
    }),

    // Canonical URL
    alternates: {
      canonical: canonicalUrl,
      ...(config.alternateUrls && config.alternateUrls.length > 0 && {
        languages: Object.fromEntries(
          config.alternateUrls.map(alt => [alt.hreflang, alt.href])
        ),
      }),
    },

    // OpenGraph
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: 'EcomBrain',
      type: config.ogType || 'website',
      ...(config.ogImage && {
        images: [
          {
            url: config.ogImage,
            width: 1200,
            height: 630,
            alt: config.title,
          },
        ],
      }),
    },

    // Twitter Card
    twitter: {
      card: config.twitterCard || 'summary_large_image',
      title: config.title,
      description: config.description,
      ...(config.ogImage && {
        images: [config.ogImage],
      }),
    },

    // Robots
    robots: {
      index: !config.noIndex,
      follow: !config.noFollow,
      googleBot: {
        index: !config.noIndex,
        follow: !config.noFollow,
      },
    },
  };

  return metadata;
}

// ═════════════════════════════════════════════════════════════════════════════
// METADATA HELPERS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate metadata for a specific page using template patterns
 */
export function generateTemplateMetadata(
  template: PageTemplate,
  name: string,
  customDescription?: string,
  options?: {
    keywords?: string[];
    canonicalUrl?: string;
    ogImage?: string;
    noIndex?: boolean;
  }
): MetadataConfig {
  return {
    title: titlePatterns[template](name),
    description: customDescription || descriptionPatterns[template](name),
    keywords: options?.keywords,
    canonicalUrl: options?.canonicalUrl,
    ogImage: options?.ogImage,
    ogType: template === 'blog' ? 'article' : 'website',
    twitterCard: 'summary_large_image',
    noIndex: options?.noIndex || false,
    noFollow: false,
  };
}

/**
 * Generate metadata for hub pages
 */
export function generateHubMetadata(
  hubName: string,
  description: string,
  slug: string
): MetadataConfig {
  const baseUrl = getBaseUrl();

  return {
    title: `${hubName} - E-commerce Resources | EcomBrain`,
    description,
    canonicalUrl: `${baseUrl}/${slug}`,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    noIndex: false,
    noFollow: false,
  };
}

/**
 * Extract keywords from title and description for automatic keyword generation
 */
export function extractKeywords(title: string, description: string): string[] {
  const text = `${title} ${description}`.toLowerCase();
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during',
    'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
  ]);

  // Extract words (2+ chars, alphanumeric)
  const words = text.match(/\b[a-z0-9]{2,}\b/g) || [];

  // Filter stop words and deduplicate
  const keywords = [...new Set(
    words.filter(word => !stopWords.has(word))
  )];

  // Return top 10 most relevant (simple frequency-based for now)
  return keywords.slice(0, 10);
}

/**
 * Truncate description to ideal length for SEO (150-160 chars)
 */
export function truncateDescription(text: string, maxLength: number = 160): string {
  if (text.length <= maxLength) {
    return text;
  }

  // Try to cut at last sentence within limit
  const lastPeriod = text.lastIndexOf('.', maxLength);
  if (lastPeriod > maxLength * 0.8) {
    return text.slice(0, lastPeriod + 1);
  }

  // Otherwise cut at last word
  const lastSpace = text.lastIndexOf(' ', maxLength);
  return text.slice(0, lastSpace) + '...';
}

/**
 * Validate metadata config for common issues
 */
export function validateMetadata(config: MetadataConfig): {
  valid: boolean;
  warnings: string[];
  errors: string[];
} {
  const warnings: string[] = [];
  const errors: string[] = [];

  // Title checks
  if (!config.title) {
    errors.push('Title is required');
  } else {
    if (config.title.length < 30) {
      warnings.push(`Title is short (${config.title.length} chars). Aim for 50-60.`);
    }
    if (config.title.length > 70) {
      warnings.push(`Title is long (${config.title.length} chars). May be truncated in SERPs.`);
    }
    if (!config.title.includes('EcomBrain') && !config.title.includes('|')) {
      warnings.push('Title should include brand name (EcomBrain)');
    }
  }

  // Description checks
  if (!config.description) {
    errors.push('Description is required');
  } else {
    if (config.description.length < 100) {
      warnings.push(`Description is short (${config.description.length} chars). Aim for 150-160.`);
    }
    if (config.description.length > 170) {
      warnings.push(`Description is long (${config.description.length} chars). May be truncated.`);
    }
  }

  // Keywords checks
  if (config.keywords) {
    if (config.keywords.length === 0) {
      warnings.push('No keywords provided. Consider adding 5-10 relevant terms.');
    }
    if (config.keywords.length > 15) {
      warnings.push('Too many keywords. Focus on 5-10 most relevant.');
    }
  }

  // URL checks
  if (config.canonicalUrl) {
    if (!config.canonicalUrl.startsWith('http')) {
      errors.push('Canonical URL must be absolute (include protocol)');
    }
  }

  return {
    valid: errors.length === 0,
    warnings,
    errors,
  };
}
