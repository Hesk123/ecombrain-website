import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ecombrain.io"),
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  title: {
    default: "EcomBrain - E-commerce Analytics & Profit Dashboard",
    template: "%s | EcomBrain",
  },
  description:
    "Real-time e-commerce analytics dashboard. Track true profit, ROAS, inventory, and orders across Shopify, WooCommerce, and more. Built for dropshipping and online stores.",
  keywords: [
    "ecommerce dashboard",
    "dropshipping analytics",
    "profit tracking",
    "ROAS calculator",
    "shopify analytics",
    "woocommerce dashboard",
    "ecommerce metrics",
    "online store analytics",
    "inventory management",
    "order tracking",
  ],
  authors: [{ name: "EcomBrain" }],
  creator: "EcomBrain",
  publisher: "EcomBrain",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecombrain.io",
    title: "EcomBrain - E-commerce Analytics & Profit Dashboard",
    description:
      "Real-time e-commerce analytics dashboard. Track true profit, ROAS, inventory, and orders across all your stores.",
    siteName: "EcomBrain",
  },
  twitter: {
    card: "summary_large_image",
    title: "EcomBrain - E-commerce Analytics & Profit Dashboard",
    description:
      "Real-time e-commerce analytics dashboard. Track true profit, ROAS, inventory, and orders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="border-b border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">E</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">
                    EcomBrain
                  </span>
                </Link>

                {/* CTA Button */}
                <Link
                  href="https://app.ecombrain.io/signup"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Start Free
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-grow">{children}</main>

          {/* Footer */}
          <footer className="border-t border-gray-200 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {/* Tools */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Tools
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/tools"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Tools
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Guides */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Guides
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/guides"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Guides
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Use Cases */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Use Cases
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/use-cases"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Use Cases
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Integrations */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Integrations
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/integrations"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Integrations
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Comparisons */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Comparisons
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/comparisons"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Comparisons
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Blog */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Blog
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/blog"
                        className="text-sm text-gray-600 hover:text-blue-600"
                      >
                        All Posts
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <p className="text-sm text-gray-500">
                    &copy; 2026 EcomBrain. All rights reserved.
                  </p>
                  <div className="flex space-x-6">
                    <Link
                      href="/privacy"
                      className="text-sm text-gray-500 hover:text-gray-900"
                    >
                      Privacy Policy
                    </Link>
                    <Link
                      href="/terms"
                      className="text-sm text-gray-500 hover:text-gray-900"
                    >
                      Terms of Service
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
