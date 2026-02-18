import Link from 'next/link'
import { Metadata } from 'next'
import { seoPageCounts } from '@/data/seo'

export const metadata: Metadata = {
  title: 'EcomBrain Resources - Free Tools & Guides for E-commerce',
  description:
    'Access 330+ free e-commerce resources including calculators, guides, use cases, integrations, and comparisons. Everything you need to grow your online store.',
  openGraph: {
    title: 'EcomBrain Resources - Free Tools & Guides for E-commerce',
    description:
      'Access 330+ free e-commerce resources including calculators, guides, use cases, integrations, and comparisons.',
    type: 'website',
  },
}

const hubs = [
  {
    title: 'Tools',
    slug: '/tools',
    description: 'Free calculators for profit margins, ROI, shipping costs, and more.',
    count: seoPageCounts.tools,
    icon: '🛠️',
    color: 'bg-blue-50 border-blue-200',
  },
  {
    title: 'Guides',
    slug: '/guides',
    description: 'Step-by-step tutorials for product research, advertising, and operations.',
    count: seoPageCounts.guides,
    icon: '📚',
    color: 'bg-green-50 border-green-200',
  },
  {
    title: 'Use Cases',
    slug: '/use-cases',
    description: 'Real-world examples of how businesses use EcomBrain to grow.',
    count: seoPageCounts.useCases,
    icon: '💼',
    color: 'bg-purple-50 border-purple-200',
  },
  {
    title: 'Integrations',
    slug: '/integrations',
    description: 'Connect EcomBrain with your favorite e-commerce platforms and tools.',
    count: seoPageCounts.integrations,
    icon: '🔌',
    color: 'bg-orange-50 border-orange-200',
  },
  {
    title: 'Comparisons',
    slug: '/comparisons',
    description: 'See how EcomBrain compares to other e-commerce analytics platforms.',
    count: seoPageCounts.comparisons,
    icon: '⚖️',
    color: 'bg-pink-50 border-pink-200',
  },
  {
    title: 'Blog',
    slug: '/blog',
    description: 'Latest insights, strategies, and trends in e-commerce.',
    count: seoPageCounts.blog,
    icon: '✍️',
    color: 'bg-indigo-50 border-indigo-200',
  },
]

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              EcomBrain Resources
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Free Tools & Guides for E-commerce
            </p>
            <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
              Access {seoPageCounts.total}+ free resources including calculators, guides, use cases,
              integrations, and comparisons. Everything you need to grow your online store.
            </p>
            <Link
              href="https://app.ecombrain.io/signup"
              className="inline-flex items-center px-8 py-4 text-lg font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </div>

      {/* Content Hubs Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse Resources</h2>
          <p className="text-lg text-gray-600">
            Choose a category to explore our comprehensive collection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hubs.map((hub) => (
            <Link
              key={hub.slug}
              href={hub.slug}
              className={`block p-6 border-2 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1 ${hub.color}`}
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{hub.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{hub.title}</h3>
                    <span className="text-sm font-semibold text-gray-600 bg-white px-2 py-1 rounded">
                      {hub.count}
                    </span>
                  </div>
                  <p className="text-gray-600">{hub.description}</p>
                </div>
              </div>
              <div className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700">
                Explore {hub.title} →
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
              Ready to Grow Your E-commerce Business?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of e-commerce businesses using EcomBrain to make data-driven decisions
              and scale faster.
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
  )
}
