/**
 * EcomBrain pSEO Type Definitions
 * Complete type system for programmatic SEO pages
 */

// ═════════════════════════════════════════════════════════════════════════════
// CORE ENUMS AND BASE TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Page intent determines the template and schema used
 */
export type PageIntent =
  | 'informational'
  | 'commercial'
  | 'transactional';

/**
 * Template types for rendering
 */
export type PageTemplate =
  | 'calculator'
  | 'guide'
  | 'use-case'
  | 'integration'
  | 'comparison'
  | 'blog';

/**
 * Schema.org structured data types
 */
export type SchemaType =
  | 'SoftwareApplication'
  | 'HowTo'
  | 'Article'
  | 'BlogPosting'
  | 'FAQPage'
  | 'BreadcrumbList'
  | 'WebPage'
  | 'Organization'
  | 'CollectionPage'
  | 'ItemList'
  | 'Product';

/**
 * Hub categories for topical clusters
 */
export type HubKey =
  | 'calculators'
  | 'guides'
  | 'integrations'
  | 'comparisons'
  | 'use-cases'
  | 'blog';

// ═════════════════════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═════════════════════════════════════════════════════════════════════════════

/**
 * FAQ item for structured data and page content
 */
export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Breadcrumb navigation item
 */
export interface BreadcrumbItem {
  label: string;
  url: string;
}

/**
 * CTA (Call-to-Action) configuration
 */
export interface CTAConfig {
  primary: {
    text: string;
    url: string;
    variant?: 'default' | 'primary' | 'secondary' | 'outline';
  };
  secondary?: {
    text: string;
    url: string;
    variant?: 'default' | 'primary' | 'secondary' | 'outline';
  };
}

/**
 * Related link for internal linking
 */
export interface RelatedLink {
  title: string;
  url: string;
  description?: string;
}

// ═════════════════════════════════════════════════════════════════════════════
// CALCULATOR TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Calculator input field definition
 */
export interface CalculatorInput {
  id?: string;
  name?: string;
  label: string;
  type: 'number' | 'text' | 'select' | 'slider' | 'radio' | 'checkbox';
  defaultValue?: string | number | boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: Array<{ value: string | number; label: string }>;
  helpText?: string;
  required?: boolean;
  validation?: {
    pattern?: string;
    message?: string;
  };
}

/**
 * Calculator output field
 */
export interface CalculatorOutput {
  id: string;
  label: string;
  format: 'currency' | 'percentage' | 'number' | 'text';
  precision?: number;
  prefix?: string;
  suffix?: string;
}

/**
 * Calculator-specific configuration
 */
export interface CalculatorConfig {
  calculatorType?: string; // e.g., "profit", "roi", "shipping"
  name?: string; // Display name of the calculator
  category?: string; // e.g., "Profitability", "Marketing", "Operations"
  inputs: CalculatorInput[];
  outputs?: CalculatorOutput[];
  formula?: string; // Description of calculation logic
  unit?: string; // e.g., "%", "$", "units"
  assumptions?: string[];
  examples?: Array<{
    title: string;
    inputs: Record<string, string | number | boolean>;
    expectedOutput: Record<string, string | number>;
  }>;
}

// ═════════════════════════════════════════════════════════════════════════════
// GUIDE TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Step in a guide - can be a simple string or detailed object
 */
export type GuideStep = string | {
  stepNumber: number;
  title: string;
  description: string;
  image?: string;
  duration?: string; // e.g., "5 minutes"
  substeps?: Array<{
    title: string;
    description: string;
  }>;
  tips?: string[];
  warnings?: string[];
  tools?: string[];
};

/**
 * Guide-specific configuration
 */
export interface GuideConfig {
  guideType: string; // e.g., "setup", "tutorial", "best-practices"
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string; // e.g., "30 minutes"
  prerequisites?: string[];
  steps: GuideStep[];
  tools?: Array<{
    name: string;
    url?: string;
    required: boolean;
  }>;
  nextSteps?: RelatedLink[];
}

// ═════════════════════════════════════════════════════════════════════════════
// USE CASE TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Use case scenario
 */
export interface UseCaseScenario {
  title: string;
  problem: string;
  solution: string;
  metrics?: Array<{
    label: string;
    value: string;
  }>;
}

/**
 * Use case-specific configuration
 */
export interface UseCaseConfig {
  industry?: string;
  businessSize?: 'startup' | 'smb' | 'enterprise';
  painPoints?: string[];
  solutions?: string[];
  scenarios?: UseCaseScenario[];
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
    photo?: string;
  };
  relatedFeatures?: RelatedLink[];
  // Fields used by use-cases-product-niches data files
  name?: string;
  niche?: string;
  challenges?: string[];
  metrics?: string[];
  successStories?: string[];
}

// ═════════════════════════════════════════════════════════════════════════════
// INTEGRATION TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Integration setup step
 */
export interface IntegrationStep {
  stepNumber: number;
  title: string;
  description: string;
  code?: string;
  image?: string;
}

/**
 * Integration-specific configuration
 */
export interface IntegrationConfig {
  platformName: string;
  platformLogo?: string;
  integrationMethod: 'api' | 'webhook' | 'plugin' | 'native' | 'zapier' | 'custom';
  setupTime?: string;
  technicalLevel?: 'no-code' | 'low-code' | 'developer';
  features: string[];
  limitations?: string[];
  setupSteps: IntegrationStep[];
  apiDocumentation?: string;
  supportedVersions?: string[];
  pricing?: {
    free: boolean;
    paidPlans?: string[];
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// COMPARISON TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Feature comparison item
 */
export interface CompetitorFeature {
  feature: string;
  ecombrain: boolean | string;
  competitor: boolean | string;
  notes?: string;
}

/**
 * Comparison-specific configuration
 */
export interface ComparisonConfig {
  competitorName: string;
  competitorLogo?: string;
  competitorUrl?: string;
  summary: {
    winner: 'ecombrain' | 'competitor' | 'tie';
    reasoning: string;
  };
  features: CompetitorFeature[];
  pricing: {
    ecombrain: {
      starting: string;
      plans: string[];
    };
    competitor: {
      starting: string;
      plans: string[];
    };
  };
  pros: {
    ecombrain: string[];
    competitor: string[];
  };
  cons: {
    ecombrain: string[];
    competitor: string[];
  };
  bestFor: {
    ecombrain: string;
    competitor: string;
  };
  verdict: string;
}

// ═════════════════════════════════════════════════════════════════════════════
// BLOG TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Blog post author
 */
export interface BlogAuthor {
  name: string;
  role?: string;
  bio?: string;
  avatar?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
}

/**
 * Blog post section
 */
export interface BlogSection {
  heading: string;
  content: string;
  subsections?: Array<{
    subheading: string;
    content: string;
  }>;
}

/**
 * Blog-specific configuration
 */
export interface BlogConfig {
  author: BlogAuthor;
  publishDate: string;
  updatedDate?: string;
  category: string;
  tags: string[];
  readingTime?: string; // e.g., "5 min read"
  featuredImage?: string;
  tableOfContents?: Array<{
    id: string;
    title: string;
    level: number; // 2 for h2, 3 for h3, etc.
  }>;
  sections: BlogSection[];
  conclusion?: string;
  relatedPosts?: RelatedLink[];
}

// ═════════════════════════════════════════════════════════════════════════════
// METADATA TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * SEO metadata configuration
 */
export interface MetadataConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  noFollow?: boolean;
  alternateUrls?: Array<{
    hreflang: string;
    href: string;
  }>;
}

/**
 * Structured data for Schema.org
 */
export interface StructuredData {
  '@context': 'https://schema.org';
  '@type': SchemaType | SchemaType[];
  [key: string]: unknown;
}

// ═════════════════════════════════════════════════════════════════════════════
// MAIN SEO PAGE TYPE
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Complete SEO page definition
 * This is the main type used throughout the system
 */
export interface SEOPage {
  // Core identifiers
  id: string;
  slug: string;
  intent: PageIntent;
  template: PageTemplate;

  // Content
  title: string;
  subtitle?: string;
  description: string;
  body?: string; // Markdown or rich text content

  // SEO
  metadata: MetadataConfig;
  structuredData?: StructuredData[];

  // SEO Keywords (used in data files)
  primaryKeyword?: string;
  supportingKeywords?: string[];
  parentHub?: string;
  relatedSlugs?: string[];
  schemaTypes?: string[];
  lastModified?: string;

  // Navigation
  breadcrumbs: BreadcrumbItem[];
  relatedPages?: RelatedLink[];

  // Page-specific configuration
  config:
    | CalculatorConfig
    | GuideConfig
    | UseCaseConfig
    | IntegrationConfig
    | ComparisonConfig
    | BlogConfig;

  // Config shortcuts (for backward compatibility with data files)
  calculatorData?: CalculatorConfig;
  guideData?: GuideConfig;
  comparisonConfig?: ComparisonConfig;
  useCaseData?: UseCaseConfig;

  // Content field (used by integrations data)
  content?: string;

  // Integration data (used by integrations data files)
  integration?: {
    platform: string;
    setupSteps: string[];
    featuresUnlocked: string[];
    requirements: string[];
    pricingTier?: string;
  };

  // Keywords object (used by integrations data)
  keywords?: {
    primary: string;
    supporting: string[];
  };

  // Category field (used by guides and use-case data)
  category?: string;

  // Reading time (used by guide pages)
  readingTime?: string;

  // Steps (used by guide data for backward compat)
  steps?: GuideStep[];

  // Use case page fields
  challenge?: string;
  solution?: string;
  benefits?: string[];
  results?: string;

  // Integration page fields
  name?: string;
  difficulty?: string;
  setupTime?: string;
  setupSteps?: Array<string | IntegrationStep>;
  requirements?: string[];

  // Optional components
  faqs?: FAQItem[];
  cta?: CTAConfig;

  // Hub relationship
  hubKey?: HubKey;
  hubTitle?: string;

  // Metadata
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  status?: 'draft' | 'published' | 'archived';
  priority?: number; // For sitemap and internal linking
}

// ═════════════════════════════════════════════════════════════════════════════
// HUB TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Hub category for organizing pages into topical clusters
 */
export interface Hub {
  key: HubKey;
  title: string;
  description: string;
  slug: string;
  icon?: string;
  metadata: MetadataConfig;
  pages: Array<{
    id: string;
    slug: string;
    title: string;
    description?: string;
    priority?: number;
  }>;
  subcategories?: Array<{
    title: string;
    slug: string;
    description?: string;
    pageIds: string[];
  }>;
}

// ═════════════════════════════════════════════════════════════════════════════
// UTILITY TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Type guard to check if config is CalculatorConfig
 */
export function isCalculatorConfig(config: SEOPage['config']): config is CalculatorConfig {
  return 'calculatorType' in config && 'inputs' in config;
}

/**
 * Type guard to check if config is GuideConfig
 */
export function isGuideConfig(config: SEOPage['config']): config is GuideConfig {
  return 'guideType' in config && 'steps' in config;
}

/**
 * Type guard to check if config is UseCaseConfig
 */
export function isUseCaseConfig(config: SEOPage['config']): config is UseCaseConfig {
  return 'painPoints' in config && 'solutions' in config;
}

/**
 * Type guard to check if config is IntegrationConfig
 */
export function isIntegrationConfig(config: SEOPage['config']): config is IntegrationConfig {
  return 'platformName' in config && 'integrationMethod' in config;
}

/**
 * Type guard to check if config is ComparisonConfig
 */
export function isComparisonConfig(config: SEOPage['config']): config is ComparisonConfig {
  return 'competitorName' in config && 'features' in config;
}

/**
 * Type guard to check if config is BlogConfig
 */
export function isBlogConfig(config: SEOPage['config']): config is BlogConfig {
  return 'author' in config && 'sections' in config;
}

/**
 * Partial page for updates
 */
export type SEOPageUpdate = Partial<Omit<SEOPage, 'id' | 'createdAt'>> & {
  id: string;
};

/**
 * Page creation payload
 */
export type SEOPageCreate = Omit<SEOPage, 'id' | 'createdAt' | 'updatedAt'>;

// ═════════════════════════════════════════════════════════════════════════════
// CONFIGURATION TYPES
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Site-wide configuration
 */
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  logo?: string;
  favicon?: string;
  defaultOgImage?: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    facebook?: string;
  };
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  gtmId?: string;
  gtagId?: string;
}

/**
 * Template rendering context
 */
export interface TemplateContext {
  page: SEOPage;
  site: SiteConfig;
  hub?: Hub;
  relatedPages?: SEOPage[];
}
