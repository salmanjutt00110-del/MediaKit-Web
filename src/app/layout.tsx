import type { Metadata, Viewport } from 'next';
import { Oxanium, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const oxanium = Oxanium({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-oxanium',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#050914' },
    { media: '(prefers-color-scheme: light)', color: '#f3f6fc' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://mediakit.website';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'MediaKit Gaming — Next-Gen Game Vault & Direct Downloads',
    template: '%s | MediaKit Gaming',
  },
  description:
    'Discover, inspect, and download verified PC, Android, macOS, Linux, and indie games directly on MediaKit Gaming. Built with 3D previews, clean system specs, and fast direct downloads.',
  keywords: [
    'MediaKit Gaming',
    'game downloads',
    'PC games download',
    'Android APK games',
    'indie game vault',
    'direct game downloads',
    'game launcher portal',
  ],
  authors: [{ name: 'MediaKit Gaming', url: baseUrl }],
  creator: 'MediaKit Gaming',
  publisher: 'MediaKit Gaming',
  applicationName: 'MediaKit Gaming',
  alternates: {
    canonical: `${baseUrl}/`,
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/logo.png', type: 'image/png' },
    ],
    shortcut: ['/favicon.png'],
    apple: [{ url: '/favicon.png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${baseUrl}/`,
    siteName: 'MediaKit Gaming',
    title: 'MediaKit Gaming — Next-Gen Game Vault & Direct Downloads',
    description:
      'Discover, inspect, and download verified PC, Android, macOS, Linux, and indie games directly on MediaKit Gaming.',
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'MediaKit Gaming Shield Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediaKit Gaming — Next-Gen Game Vault & Direct Downloads',
    description:
      'Discover, inspect, and download verified PC, Android, macOS, and indie games on MediaKit Gaming.',
    images: [`${baseUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: `${baseUrl}/`,
      name: 'MediaKit Gaming',
      description: 'Next-Gen Game Vault & Direct Downloads for PC, Android, macOS, Linux, and Web.',
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${baseUrl}/?q={search_term_string}#vault`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'MediaKit Gaming',
      url: `${baseUrl}/`,
      logo: `${baseUrl}/logo.png`,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${oxanium.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mediakit-gaming-theme');
                  var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
