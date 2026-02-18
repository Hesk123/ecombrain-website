import Link from 'next/link'
import { Metadata } from 'next'
import { tools } from '@/data/seo'
import { generateCollectionSchema } from '@/lib/seo/schema'

export const metadata: Metadata = {
  title: 'E-commerce Tools - Free Calculators | EcomBrain',
  description:
    'Access 50+ free e-commerce calculators for profit margins, ROI, shipping costs, break-even analysis, and more. Essential tools for online store owners.',
  openGraph: {
    title: 'E-commerce Tools - Free Calculators | EcomBrain',
    description:
      'Access 50+ free e-commerce calculators for profit margins, ROI, shipping costs, break-even analysis, and more.',
    type: 'website',
  },
}

// Generate CollectionPage schema for the tools hub
const collectionSchema = generateCollectionSchema(
  'E-commerce Calculators',
  'Free calculators for profit margins, ROI, shipping, and more e-commerce metrics',
  'https://ecombrain.io/tools',
  tools.map((tool) => ({
    name: tool.title || '',
    url: `https://ecombrain.io/tools/${tool.slug}`,
    description: tool.description || '',
  }))
)

// Breadcrumb schema for tools hub
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://ecombrain.io',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Tools',
      item: 'https://ecombrain.io/tools',
    },
  ],
}

// Categories for organizing calculators
const categories = [
  {
    name: 'Profitability',
    calculators: tools.filter(
      (t) => t.calculatorData?.category === 'Profitability'
    ),
  },
  {
    name: 'Marketing & Advertising',
    calculators: tools.filter(
      (t) => t.calculatorData?.category === 'Marketing & Advertising'
    ),
  },
  {
    name: 'Inventory & Operations',
    calculators: tools.filter(
      (t) => t.calculatorData?.category === 'Inventory & Operations'
    ),
  },
  {
    name: 'Shipping & Logistics',
    calculators: tools.filter(
      (t) => t.calculatorData?.category === 'Shipping & Logistics'
    ),
  },
]

export default function ToolsHubPage() {
  // Featured calculators (first 6)
  const featuredCalculators = tools.slice(0, 6)
  // Remaining calculators
  const remainingCalculators = tools.slice(6)

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <div className="bg-white">
        {/* Breadcrumbs */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center text-sm">
              <Link
                href="/"
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Tools</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6">
                <span className="text-3xl">🛠️</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                E-commerce Calculators
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Free Tools for Online Store Owners
              </p>
              <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
                Access {tools.length} free calculators for profit margins, ROI,
                shipping costs, break-even analysis, and more. Essential tools
                to make data-driven decisions for your e-commerce business.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Calculators Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Calculators
            </h2>
            <p className="text-lg text-gray-600">
              Most popular tools for e-commerce businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {featuredCalculators.map((calculator) => (
              <Link
                key={calculator.slug}
                href={`/tools/${calculator.slug}`}
                className="group block p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {calculator.title}
                  </h3>
                  <span className="text-2xl">🧮</span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {calculator.description}
                </p>
                <div className="flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  Use Calculator →
                </div>
              </Link>
            ))}
          </div>

          {/* All Calculators List */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              All Calculators
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Browse our complete collection of e-commerce tools
            </p>
          </div>

          <div className="space-y-3">
            {remainingCalculators.map((calculator, index) => (
              <Link
                key={calculator.slug}
                href={`/tools/${calculator.slug}`}
                className="group flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-semibold">
                    {index + 7}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                      {calculator.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-1">
                      {calculator.description}
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <span className="inline-flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    Calculate →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gray-50 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready for More Advanced Analytics?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                These calculators are just the beginning. EcomBrain provides
                automated analytics, real-time insights, and AI-powered
                recommendations for your entire e-commerce business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="https://app.ecombrain.io/signup"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 transition-colors"
                >
                  Watch Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
