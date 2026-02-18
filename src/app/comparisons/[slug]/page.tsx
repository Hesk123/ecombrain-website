import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { comparisons } from '@/data/seo';
import { CompetitorFeature } from '@/types/seo';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return comparisons
    .filter((comparison) => comparison.slug)
    .map((comparison) => ({
      slug: comparison.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const comparison = comparisons.find((c) => c.slug === params.slug);

  if (!comparison) {
    return {
      title: 'Comparison Not Found',
    };
  }

  return {
    title: `${comparison.title} - EcomBrain Comparison`,
    description: comparison.description,
    openGraph: {
      title: comparison.title,
      description: comparison.description,
      type: 'article',
    },
  };
}

export default function ComparisonPage({ params }: Props) {
  const comparison = comparisons.find((c) => c.slug === params.slug);

  if (!comparison) {
    notFound();
  }

  // Find other comparisons
  const otherComparisons = comparisons
    .filter((c) => c.slug !== comparison.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm mb-8">
          <Link href="/comparisons" className="text-blue-600 hover:underline">
            Comparisons
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{comparison.title}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {comparison.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {comparison.description}
          </p>
          {comparison.winner && (
            <div className="mt-6 inline-block px-6 py-3 bg-green-100 text-green-700 rounded-lg text-lg font-semibold">
              Winner: {comparison.winner}
            </div>
          )}
        </div>

        {/* Feature Comparison Table */}
        {comparison.featureMatrix && comparison.featureMatrix.length > 0 && (
          <div className="mb-12 overflow-x-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Feature Comparison
            </h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Feature
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-blue-600">
                    EcomBrain
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-900">
                    {comparison.competitorName || 'Competitor'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.featureMatrix.map((row: CompetitorFeature, index: number) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-4 py-3 text-gray-700">
                      {row.feature}
                    </td>
                    <td className="border border-gray-200 px-4 py-3 text-center">
                      {row.ecombrain === true ? (
                        <span className="text-green-600 text-xl">✓</span>
                      ) : row.ecombrain === false ? (
                        <span className="text-red-600 text-xl">✗</span>
                      ) : (
                        <span className="text-gray-700">{row.ecombrain}</span>
                      )}
                    </td>
                    <td className="border border-gray-200 px-4 py-3 text-center">
                      {row.competitor === true ? (
                        <span className="text-green-600 text-xl">✓</span>
                      ) : row.competitor === false ? (
                        <span className="text-red-600 text-xl">✗</span>
                      ) : (
                        <span className="text-gray-700">{row.competitor}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pros and Cons */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {comparison.ecombrainPros && comparison.ecombrainPros.length > 0 && (
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                EcomBrain Advantages
              </h3>
              <ul className="space-y-2">
                {comparison.ecombrainPros.map((pro: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 font-bold">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {comparison.competitorPros && comparison.competitorPros.length > 0 && (
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {comparison.competitorName || 'Competitor'} Advantages
              </h3>
              <ul className="space-y-2">
                {comparison.competitorPros.map((pro: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 font-bold">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Pricing Comparison */}
        {comparison.pricingComparison && (
          <div className="mb-12 bg-purple-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Pricing Comparison
            </h2>
            <p className="text-gray-700 text-lg">{comparison.pricingComparison}</p>
          </div>
        )}

        {/* Verdict */}
        {comparison.verdict && (
          <div className="mb-12 bg-gray-50 p-8 rounded-lg border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Verdict
            </h2>
            <p className="text-gray-700 text-lg">{comparison.verdict}</p>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-lg text-center text-white mb-12">
          <h2 className="text-2xl font-bold mb-4">
            Ready to try the winner?
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Start your free trial of EcomBrain today
          </p>
          <Link
            href="https://app.ecombrain.io/signup"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Free Trial
          </Link>
        </div>

        {/* Other Comparisons */}
        {otherComparisons.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Other Comparisons
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherComparisons.map((other) => (
                <Link
                  key={other.slug}
                  href={`/comparisons/${other.slug}`}
                  className="block p-6 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {other.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {other.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export const revalidate = 3600; // Revalidate every hour
