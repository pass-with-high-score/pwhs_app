import type { Metadata } from "next";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pwhs.app'),
  title: {
    // 58 characters - optimal for Google SERP
    default: "PWHS | Open Source Mobile Apps & Developer Tools Vietnam",
    template: "%s | PWHS",
  },
  // 158 characters - optimal for meta description
  description: "PWHS builds open source mobile apps and developer tools from Vietnam. Explore our Android, iOS projects built with Kotlin, Swift, React & TypeScript.",
  keywords: [
    "PWHS",
    "open source apps",
    "mobile app development",
    "Vietnam developers",
    "Android apps",
    "iOS apps",
    "Kotlin",
    "Swift",
    "TypeScript",
    "developer tools",
    "pass with high score",
  ],
  authors: [{ name: "PWHS Team", url: "https://github.com/pass-with-high-score" }],
  creator: "PWHS Team",
  publisher: "PWHS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
  alternates: {
    canonical: 'https://pwhs.app',
  },
  openGraph: {
    // OG title can be slightly different, optimized for social sharing
    title: "PWHS - Open Source Apps from Vietnam 🇻🇳",
    description: "We build mobile apps & developer tools for everyone. Open source projects in Kotlin, Swift, TypeScript.",
    url: "https://pwhs.app",
    siteName: "PWHS",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: '/logo.svg',
        width: 512,
        height: 512,
        alt: 'PWHS - Open Source Mobile Apps from Vietnam',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nqm_gaming",
    title: "PWHS - Open Source Apps from Vietnam 🇻🇳",
    description: "Building mobile apps & tools with Kotlin, Swift, TypeScript. Made in Vietnam.",
    images: ['/logo.svg'],
    creator: "@nqm_gaming",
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

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://pwhs.app/#organization',
      name: 'PWHS',
      alternateName: 'Pass With High Score',
      url: 'https://pwhs.app',
      logo: {
        '@type': 'ImageObject',
        url: 'https://pwhs.app/logo.svg',
        width: 512,
        height: 512,
      },
      sameAs: [
        'https://github.com/pass-with-high-score',
        'https://twitter.com/nqm_gaming',
      ],
      description: 'We make applications for us and everyone! Building apps and tools with passion from Vietnam.',
      foundingLocation: {
        '@type': 'Place',
        name: 'Vietnam',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://pwhs.app/#website',
      url: 'https://pwhs.app',
      name: 'PWHS',
      description: 'We make applications for us and everyone!',
      publisher: {
        '@id': 'https://pwhs.app/#organization',
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://pwhs.app/#webpage',
      url: 'https://pwhs.app',
      name: 'PWHS - We are a team!',
      isPartOf: {
        '@id': 'https://pwhs.app/#website',
      },
      about: {
        '@id': 'https://pwhs.app/#organization',
      },
      description: 'We make applications for us and everyone! Building apps and tools with passion from Vietnam.',
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to external resources for faster loading */}
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <link rel="dns-prefetch" href="https://avatars.githubusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${jetbrainsMono.variable} ${ibmPlexSans.variable}`}>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
