import { Metadata } from 'next';
import Link from 'next/link';
import { comparisons } from '@/data/seo';

export const metadata: Metadata = {
  title: 'EcomBrain Comparisons - How We Stack Up Against Competitors',
  description: 'Compare EcomBrain with Dropship.io, Sell The Trend, Niche Scraper, and other e-commerce research tools.',
  openGraph: {
    title: 'EcomBrain Comparisons - See the Difference',
    description: 'Detailed comparisons of EcomBrain vs competitors',
  },
};

export default function ComparisonsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            EcomBrain vs Competitors
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how EcomBrain compares to other e-commerce research and analytics tools
          </p>
        </div>

        {/* Comparisons Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {comparisons.map((comparison) => (
            <Link
              key={comparison.slug}
              href={`/comparisons/${comparison.slug}`}
              className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {comparison.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {comparison.description}
              </p>
              {comparison.winner && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    Winner: {comparison.winner}
                  </span>
                </div>
              )}
              <span className="text-blue-600 font-medium text-sm">
                View detailed comparison →
              </span>
            </Link>
          ))}
        </div>

        {/* Why Choose EcomBrain */}
        <div className="bg-blue-50 p-12 rounded-lg mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Why Choose EcomBrain?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                More Accurate Data
              </h3>
              <p className="text-gray-600">
                Real-time tracking with verified metrics, not estimates
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Better Value
              </h3>
              <p className="text-gray-600">
                More features at a lower price than competitors
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Easier to Use
              </h3>
              <p className="text-gray-600">
                Intuitive interface built by e-commerce sellers
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-12 rounded-lg text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to see the difference?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Start your free trial and compare EcomBrain yourself
          </p>
          <Link
            href="https://app.ecombrain.io/signup"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}

export const revalidate = 3600; // Revalidate every hour
