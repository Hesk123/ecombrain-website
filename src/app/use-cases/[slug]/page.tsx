import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allUseCases } from '@/data/seo';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return allUseCases
    .filter((useCase) => useCase.slug)
    .map((useCase) => ({
      slug: useCase.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const useCase = allUseCases.find((u) => u.slug === params.slug);

  if (!useCase) {
    return {
      title: 'Use Case Not Found',
    };
  }

  return {
    title: `${useCase.title} - EcomBrain Use Case`,
    description: useCase.description,
    openGraph: {
      title: useCase.title,
      description: useCase.description,
      type: 'article',
    },
  };
}

export default function UseCasePage({ params }: Props) {
  const useCase = allUseCases.find((u) => u.slug === params.slug);

  if (!useCase) {
    notFound();
  }

  // Find related use cases (same category)
  const relatedUseCases = allUseCases
    .filter((u) => u.category === useCase.category && u.slug !== useCase.slug)
    .slice(0, 3);

  // Generate Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: useCase.title,
    description: useCase.description,
    articleBody: useCase.solution,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Breadcrumb */}
          <nav className="text-sm mb-8">
            <Link href="/use-cases" className="text-blue-600 hover:underline">
              Use Cases
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">{useCase.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-12">
            {useCase.category && (
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                {useCase.category}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {useCase.title}
            </h1>
            <p className="text-xl text-gray-600">{useCase.description}</p>
          </div>

          {/* Challenge */}
          {useCase.challenge && (
            <div className="mb-12 bg-red-50 p-8 rounded-lg border-l-4 border-red-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                The Challenge
              </h2>
              <p className="text-gray-700 text-lg">{useCase.challenge}</p>
            </div>
          )}

          {/* Solution */}
          {useCase.solution && (
            <div className="mb-12 bg-green-50 p-8 rounded-lg border-l-4 border-green-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                How EcomBrain Solves It
              </h2>
              <p className="text-gray-700 text-lg">{useCase.solution}</p>
            </div>
          )}

          {/* Benefits */}
          {useCase.benefits && useCase.benefits.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Key Benefits
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {useCase.benefits.map((benefit: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </div>
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {useCase.results && (
            <div className="mb-12 bg-purple-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Expected Results
              </h2>
              <p className="text-gray-700 text-lg">{useCase.results}</p>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-lg text-center text-white mb-12">
            <h2 className="text-2xl font-bold mb-4">
              Ready to solve this challenge?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Start using EcomBrain to transform your e-commerce business
            </p>
            <Link
              href="https://app.ecombrain.io/signup"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Related Use Cases */}
          {relatedUseCases.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Related Use Cases
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedUseCases.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/use-cases/${related.slug}`}
                    className="block p-6 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {related.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export const revalidate = 3600; // Revalidate every hour
