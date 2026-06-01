import type { Metadata } from 'next';
import Navigation from './components/Navigation';
import './globals.css';

const title = 'Beneath the Moonlit Veil | Fantasy Novel';
const description = 'A magical young adult fantasy novel about courage, friendship, and emotional growth. Explore the world of Aravelle, meet unforgettable characters, and discover a magic system shaped by love and compassion.';
const url = 'https://aravelle-novel.com';
const ogImage = 'https://aravelle-novel.com/og-image.jpg';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'fantasy novel',
    'young adult',
    'fantasy book',
    'romance',
    'adventure',
    'magical world',
    'indie author',
  ],
  viewport: { width: 'device-width', initialScale: 1 },
  authors: [{ name: 'Ava Larkspur' }],
  creator: 'Ava Larkspur',
  publisher: 'Aravelle Publishing',
  icons: {
    icon: '/favicon.ico',
  },

  /* Open Graph */
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url,
    title,
    description,
    siteName: 'Beneath the Moonlit Veil',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Beneath the Moonlit Veil - A Fantasy Novel',
        type: 'image/jpeg',
      },
      {
        url: 'https://aravelle-novel.com/og-image-square.jpg',
        width: 800,
        height: 800,
        alt: 'Beneath the Moonlit Veil',
        type: 'image/jpeg',
      },
    ],
  },

  /* Twitter / X Card */
  twitter: {
    card: 'summary_large_image',
    site: '@avabooks',
    creator: '@avabooks',
    title,
    description,
    images: [ogImage],
  },

  /* Additional Meta */
  metadataBase: new URL(url),
  alternates: {
    canonical: url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#08132c" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Aravelle" />

        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="pt-16">
        <Navigation />
        {children}

        {/* JSON-LD Schema for Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Book',
              name: 'Beneath the Moonlit Veil',
              author: {
                '@type': 'Person',
                name: 'Ava Larkspur',
              },
              datePublished: '2026-07-15',
              description,
              inLanguage: 'en-US',
              genre: ['Young Adult', 'Fantasy', 'Romance'],
              image: ogImage,
            }),
          }}
        />
      </body>
    </html>
  );
}
