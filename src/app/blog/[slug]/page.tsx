import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allBlogPosts } from '@/data/seo';
import { BlogSection } from '@/types/seo';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedDate: string;
  category: string;
  readTime: number;
  primaryKeyword: string;
  supportingKeywords: string[];
  relatedBlogs: string[];
  faqs: Array<{ question: string; answer: string }>;
  contentSummary: string;
  lastModified: string;
  sections?: BlogSection[];
  keyTakeaways?: string[];
}

const typedBlogPosts = allBlogPosts as BlogPost[];

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return typedBlogPosts
    .filter((post) => post.slug)
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = typedBlogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} - EcomBrain Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedDate,
      authors: [post.author],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = typedBlogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  // Find related posts (same category)
  const relatedPosts = typedBlogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  // Generate Article Schema
  const description = post.excerpt;
  const readingTime = post.readTime ? `${post.readTime} min read` : undefined;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    datePublished: post.publishedDate,
    publisher: {
      '@type': 'Organization',
      name: 'EcomBrain',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="min-h-screen bg-white">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Breadcrumb */}
          <nav className="text-sm mb-8">
            <Link href="/blog" className="text-blue-600 hover:underline">
              Blog
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">{post.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              {post.category && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {post.category}
                </span>
              )}
              {readingTime && (
                <span className="text-gray-500 text-sm">{readingTime}</span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-600">
              <span className="font-medium">{post.author}</span>
              <span>•</span>
              <time>{post.publishedDate}</time>
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-gray-600 leading-relaxed">
              {description}
            </p>

            {/* Main content sections */}
            {post.sections && post.sections.length > 0 && (
              <div className="space-y-8 mt-8">
                {post.sections.map((section: BlogSection, index: number) => (
                  <section key={index}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      {section.heading}
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            )}

            {/* Key takeaways */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="bg-blue-50 p-8 rounded-lg my-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {post.keyTakeaways.map((takeaway: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <span className="text-blue-600 font-bold">•</span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-lg text-center text-white mb-12">
            <h2 className="text-2xl font-bold mb-4">
              Ready to put this into practice?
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

          {/* Author Bio */}
          <div className="bg-gray-50 p-6 rounded-lg mb-12">
            <h3 className="font-bold text-gray-900 mb-2">About {post.author}</h3>
            <p className="text-gray-600">
              Expert e-commerce strategist and contributor to the EcomBrain blog.
            </p>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Related Articles
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="block p-6 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {related.excerpt}
                    </p>
                    <span className="text-gray-500 text-xs">{related.publishedDate}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </>
  );
}

export const revalidate = 3600; // Revalidate every hour
