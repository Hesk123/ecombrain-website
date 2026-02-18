import { Metadata } from 'next';
import Link from 'next/link';
import { allGuides } from '@/data/seo';

export const metadata: Metadata = {
  title: 'EcomBrain Guides - Step-by-Step Tutorials for E-commerce Success',
  description: 'Comprehensive guides covering product research, market analysis, competitor tracking, and e-commerce optimization strategies.',
  openGraph: {
    title: 'EcomBrain Guides - Step-by-Step Tutorials',
    description: 'Learn how to master e-commerce with our detailed guides',
  },
};

// Group guides by category
const guidesByCategory = allGuides.reduce((acc, guide) => {
  const category = guide.category || 'General';
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(guide);
  return acc;
}, {} as Record<string, typeof allGuides>);

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            EcomBrain Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Step-by-step tutorials to help you master product research, market analysis,
            and e-commerce optimization
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {(Object.entries(guidesByCategory) as [string, typeof allGuides][]).map(([category, guides]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">
                {category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {guide.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {guide.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-medium">
                        Read guide →
                      </span>
                      {guide.readingTime && (
                        <span className="text-gray-500">
                          {guide.readingTime}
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
