import type { Metadata, Viewport } from 'next';
import { Oxanium, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_NAME, SITE_URL, buildWebsiteOrganizationSchema } from '@/lib/seo';
import './globals.css';

const oxanium = Oxanium({
  subsets: ['latin'],
  variable: '--font-oxanium',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#11141c' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MediaKit Gaming — Play Store for PC Games, Android APKs & Mods',
    template: '%s | MediaKit Gaming',
  },
  description:
    'Discover and download curated PC Windows games, Android APKs, macOS, Linux, WebGL titles, and community mods on MediaKit Gaming. Verified specs, screenshots, and fast direct downloads.',
  keywords: [
    'MediaKit Gaming',
    'game store',
    'free PC games download',
    'Android APK games',
    'indie game store',
    'direct game downloads',
    'game mods download',
    'PC game vault',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      en: `${SITE_URL}/`,
      'x-default': `${SITE_URL}/`,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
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
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: 'MediaKit Gaming — Play Store for PC Games, Android APKs & Mods',
    description:
      'Discover and download verified PC, Android APK, macOS, Linux, and indie games with full system specs and fast direct downloads.',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'MediaKit Gaming Storefront Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediaKit Gaming — Play Store for PC Games, Android APKs & Mods',
    description:
      'Curated PC, Android APK, macOS, Linux & Mod releases with verified specs and direct downloads.',
    images: [`${SITE_URL}/og-image.png`],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootSchema = buildWebsiteOrganizationSchema();

  return (
    <html
      lang="en"
      data-theme="light"
      className={`${oxanium.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mediakit-gaming-theme');
                  var theme = (saved === 'dark' || saved === 'light') ? saved : 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
