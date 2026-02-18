import { Metadata } from 'next';
import Link from 'next/link';
import { allUseCases } from '@/data/seo';

export const metadata: Metadata = {
  title: 'EcomBrain Use Cases - Real-World E-commerce Solutions',
  description: 'Discover how EcomBrain solves common e-commerce challenges for dropshippers, brand owners, and agencies.',
  openGraph: {
    title: 'EcomBrain Use Cases - Real-World Solutions',
    description: 'See how EcomBrain helps e-commerce businesses succeed',
  },
};

// Group use cases by category
const useCasesByCategory = allUseCases.reduce((acc, useCase) => {
  const category = useCase.category || 'General';
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(useCase);
  return acc;
}, {} as Record<string, typeof allUseCases>);

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            EcomBrain Use Cases
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how EcomBrain helps e-commerce businesses solve real challenges
            and achieve measurable results
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {(Object.entries(useCasesByCategory) as [string, typeof allUseCases][]).map(([category, useCases]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">
                {category}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {useCases.map((useCase) => (
                  <Link
                    key={useCase.slug}
                    href={`/use-cases/${useCase.slug}`}
                    className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {useCase.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {useCase.description}
                    </p>
                    {useCase.challenge && (
                      <div className="mb-3">
                        <span className="text-xs font-semibold text-gray-500 uppercase">
                          Challenge
                        </span>
                        <p className="text-sm text-gray-700 mt-1">
                          {useCase.challenge}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-medium">
                        Read case study →
                      </span>
                      {useCase.category && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          {useCase.category}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const revalidate = 3600; // Revalidate every hour
