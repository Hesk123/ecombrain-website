import { Metadata } from 'next';
import Link from 'next/link';
import { allBlogPosts } from '@/data/seo';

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
}

export const metadata: Metadata = {
  title: 'EcomBrain Blog - E-commerce Tips, Strategies & Industry Insights',
  description: 'Expert advice on dropshipping, product research, market analysis, and e-commerce growth strategies.',
  openGraph: {
    title: 'EcomBrain Blog - E-commerce Insights',
    description: 'Latest tips and strategies for e-commerce success',
  },
};

// Group posts by category
const postsByCategory = (allBlogPosts as BlogPost[]).reduce((acc, post) => {
  const category = post.category || 'General';
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(post);
  return acc;
}, {} as Record<string, BlogPost[]>);

export default function BlogPage() {
  // Featured post (most recent)
  const featuredPost = (allBlogPosts as BlogPost[])[0];
  const otherPosts = (allBlogPosts as BlogPost[]).slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            EcomBrain Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice, actionable strategies, and the latest insights
            for e-commerce success
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="block mb-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <div className="p-8 md:p-12 text-white">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                Featured Post
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-lg mb-6 opacity-90">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span>{featuredPost.author}</span>
                <span>•</span>
                <span>{featuredPost.publishedDate}</span>
                {featuredPost.readTime && (
                  <>
                    <span>•</span>
                    <span>{`${featuredPost.readTime} min read`}</span>
                  </>
                )}
              </div>
            </div>
          </Link>
        )}

        {/* Categories */}
        <div className="space-y-12">
          {Object.entries(postsByCategory).map(([category, posts]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">
                {category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {post.category && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                            {post.category}
                          </span>
                        )}
                        {post.readTime && (
                          <span className="text-gray-500 text-xs">
                            {`${post.readTime} min read`}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">{post.author}</span>
                        <span className="text-gray-400">{post.publishedDate}</span>
                      </div>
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
