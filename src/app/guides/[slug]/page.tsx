import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allGuides } from '@/data/seo';
import { GuideStep, FAQItem } from '@/types/seo';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return allGuides
    .filter((guide) => guide.slug)
    .map((guide) => ({
      slug: guide.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = allGuides.find((g) => g.slug === params.slug);

  if (!guide) {
    return {
      title: 'Guide Not Found',
    };
  }

  return {
    title: `${guide.title} - EcomBrain Guide`,
    description: guide.description,
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
    },
  };
}

export default function GuidePage({ params }: Props) {
  const guide = allGuides.find((g) => g.slug === params.slug);

  if (!guide) {
    notFound();
  }

  // Find related guides (same category)
  const relatedGuides = allGuides
    .filter((g) => g.category === guide.category && g.slug !== guide.slug)
    .slice(0, 3);

  // Generate HowTo Schema
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: guide.title,
    description: guide.description,
    step: guide.steps?.map((step: GuideStep, index: number) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: typeof step === 'string' ? `Step ${index + 1}` : step.title,
      text: typeof step === 'string' ? step : step.description,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Breadcrumb */}
          <nav className="text-sm mb-8">
            <Link href="/guides" className="text-blue-600 hover:underline">
              Guides
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">{guide.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              {guide.category && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {guide.category}
                </span>
              )}
              {guide.readingTime && (
                <span className="text-gray-500 text-sm">{guide.readingTime}</span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {guide.title}
            </h1>
            <p className="text-xl text-gray-600">{guide.description}</p>
          </div>

          {/* Steps */}
          {guide.steps && guide.steps.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Step-by-Step Instructions
              </h2>
              <div className="space-y-8">
                {guide.steps.map((step: GuideStep, index: number) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {typeof step === 'string' ? `Step ${index + 1}` : step.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {typeof step === 'string' ? step : step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs */}
          {guide.faqs && guide.faqs.length > 0 && (
            <div className="mb-12 bg-gray-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {guide.faqs.map((faq: FAQItem, index: number) => (
                  <div key={index}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-lg text-center text-white mb-12">
            <h2 className="text-2xl font-bold mb-4">
              Ready to apply what you learned?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Start using EcomBrain to implement these strategies today
            </p>
            <Link
              href="https://app.ecombrain.io/signup"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Related Guides */}
          {relatedGuides.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Related Guides
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedGuides.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/guides/${related.slug}`}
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
