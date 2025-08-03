import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Providers } from '@/components/providers';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'INPUSLIN',
  description:
    "Discover INPUSLIN's premium baby strollers designed with 100 years of expertise. Shop convertible, travel, and lightweight strollers with superior safety standards and modern design.",
  keywords:
    'baby stroller, baby pram, convertible stroller, travel stroller, lightweight stroller, infant stroller, toddler stroller, INPUSLIN, baby gear, child safety',
  authors: [{ name: 'INPUSLIN' }],
  creator: 'INPUSLIN',
  publisher: 'INPUSLIN',
  metadataBase: new URL('https://nunnfn.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'INPUSLIN - Premium Baby Strollers | Focus on Safety for 100 Years',
    description:
      "Discover INPUSLIN's premium baby strollers designed with 100 years of expertise. Shop convertible, travel, and lightweight strollers with superior safety standards.",
    url: 'https://nunnfn.com',
    siteName: 'INPUSLIN',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'INPUSLIN Premium Baby Strollers',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INPUSLIN - Premium Baby Strollers',
    description: 'Premium baby strollers designed with 100 years of expertise',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable}`}
    >
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge,chrome=1" />
        <meta name="renderer" content="webkit" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          href="/favicon-16x16.png"
          type="image/png"
          sizes="16x16"
        />
        <link
          rel="icon"
          href="/favicon-32x32.png"
          type="image/png"
          sizes="32x32"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'INPUSLIN',
              description:
                'Premium baby strollers designed for modern families',
              url: 'https://nunnfn.com',
              logo: 'https://nunnfn.com/logo.png',
              sameAs: [
                'https://facebook.com/inpuslin',
                'https://instagram.com/inpuslin',
                'https://twitter.com/inpuslin',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-800-INPUSLIN',
                contactType: 'customer service',
              },
            }),
          }}
        />
        { }
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var isIE = /MSIE|Trident/.test(navigator.userAgent);
                var isOldIE = /MSIE [1-9]\\.|MSIE 10\\./.test(navigator.userAgent);
                if (isOldIE) {
                  window.location.href = '/ie.html';
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.className} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <Header />
          <div className="container mx-auto">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
