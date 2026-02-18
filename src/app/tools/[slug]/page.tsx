import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { tools } from '@/data/seo'
import { CalculatorInput, FAQItem } from '@/types/seo'
import {
  generateSoftwareApplicationSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo/schema'

// ═════════════════════════════════════════════════════════════════════════════
// STATIC PARAMS GENERATION
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate static params for all 50 calculator pages
 * This enables static generation at build time
 */
export async function generateStaticParams() {
  return tools
    .filter((tool) => tool.slug)
    .map((tool) => ({
      slug: tool.slug,
    }))
}

// ═════════════════════════════════════════════════════════════════════════════
// METADATA GENERATION
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Generate dynamic metadata for each calculator page
 */
export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const calculator = tools.find((t) => t.slug === params.slug)

  if (!calculator) {
    return {
      title: 'Calculator Not Found',
    }
  }

  return {
    title: calculator.title,
    description: calculator.description,
    keywords: [
      ...(calculator.primaryKeyword ? [calculator.primaryKeyword] : []),
      ...(calculator.supportingKeywords || []),
    ],
    openGraph: {
      title: calculator.title,
      description: calculator.description,
      type: 'website',
      url: `https://ecombrain.io/tools/${calculator.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: calculator.title,
      description: calculator.description,
    },
    alternates: {
      canonical: `https://ecombrain.io/tools/${calculator.slug}`,
    },
  }
}

// ═════════════════════════════════════════════════════════════════════════════
// PAGE COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Dynamic calculator page component
 * ISR revalidation: 7 days
 */
export const revalidate = 604800 // 7 days in seconds

export default function CalculatorPage({
  params,
}: {
  params: { slug: string }
}) {
  // Find the calculator
  const calculator = tools.find((t) => t.slug === params.slug)

  if (!calculator) {
    notFound()
  }

  // Find related calculators (max 6)
  const relatedCalculators = tools
    .filter((t) =>
      t.slug !== calculator.slug &&
      calculator.relatedSlugs?.includes(t.slug!)
    )
    .slice(0, 6)

  // If not enough related calculators, add more from same category
  if (relatedCalculators.length < 6) {
    const additionalCalculators = tools
      .filter(
        (t) =>
          t.slug !== calculator.slug &&
          !relatedCalculators.some((rc) => rc.slug === t.slug) &&
          t.calculatorData?.category === calculator.calculatorData?.category
      )
      .slice(0, 6 - relatedCalculators.length)

    relatedCalculators.push(...additionalCalculators)
  }

  // Generate structured data
  const baseUrl = 'https://ecombrain.io'
  const pageUrl = `${baseUrl}/tools/${calculator.slug}`

  const breadcrumbItems = [
    { label: 'Home', url: baseUrl },
    { label: 'Tools', url: `${baseUrl}/tools` },
    { label: calculator.calculatorData?.name || calculator.title || '', url: pageUrl },
  ]

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems)
  const softwareAppSchema = generateSoftwareApplicationSchema(
    calculator.calculatorData?.name || calculator.title || '',
    calculator.description || '',
    pageUrl
  )

  const faqSchema = calculator.faqs
    ? generateFAQSchema(calculator.faqs, pageUrl)
    : null

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppSchema),
        }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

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
              <Link
                href="/tools"
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Tools
              </Link>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-900 font-medium">
                {calculator.calculatorData?.name || calculator.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6">
                <span className="text-3xl">🧮</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {calculator.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                {calculator.description}
              </p>
              {calculator.calculatorData?.category && (
                <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {calculator.calculatorData.category}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Calculator Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calculator Interface - Main Column */}
            <div className="lg:col-span-2">
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Calculator
                </h2>

                {/* Placeholder Calculator Interface */}
                <div className="space-y-6">
                  {/* Input Fields */}
                  {calculator.calculatorData?.inputs?.map((input: CalculatorInput, index: number) => (
                    <div key={index}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {input.label}
                      </label>
                      <input
                        type={input.type}
                        placeholder={input.label}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ))}

                  {/* Calculate Button */}
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    Calculate
                  </button>

                  {/* Result Display */}
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-2">Result</p>
                      <p className="text-4xl font-bold text-blue-600">--</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {calculator.calculatorData?.unit || ''}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Formula Description */}
                {calculator.calculatorData?.formula && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      How It&apos;s Calculated
                    </h3>
                    <p className="text-gray-600 font-mono text-sm bg-gray-50 p-4 rounded-lg">
                      {calculator.calculatorData.formula}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Info
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span className="text-gray-700">100% Free to use</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span className="text-gray-700">No registration required</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span className="text-gray-700">Instant calculations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span className="text-gray-700">Mobile-friendly</span>
                  </li>
                </ul>
              </div>

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">
                  Want Automated Analytics?
                </h3>
                <p className="text-blue-100 text-sm mb-4">
                  Get real-time insights and AI-powered recommendations with
                  EcomBrain.
                </p>
                <Link
                  href="https://app.ecombrain.io/signup"
                  className="block w-full bg-white text-blue-600 text-center font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        {calculator.faqs && calculator.faqs.length > 0 && (
          <div className="bg-gray-50 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {calculator.faqs.map((faq: FAQItem, index: number) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-6"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Related Calculators */}
        {relatedCalculators.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Related Calculators
              </h2>
              <p className="text-lg text-gray-600">
                Other tools you might find useful
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCalculators.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group block p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {tool.title}
                    </h3>
                    <span className="text-xl">🧮</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {tool.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    Use Calculator →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="bg-gray-50 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready for Advanced Analytics?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                This calculator is just the beginning. EcomBrain provides
                automated analytics, real-time insights, and AI-powered
                recommendations for your entire business.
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
