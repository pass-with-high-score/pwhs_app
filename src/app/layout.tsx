import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pwhs.app"),
  title: {
    default: "PWHS | Privacy-First Open-Source Apps — 1.2M+ Downloads",
    template: "%s | PWHS",
  },
  description:
    "PWHS (Pass With High Score / NQM Innovation Lab) builds 100% ad-free, open-source Android apps including Universal Installer, BlockAds / ZephyrNG, Bento Files, ANeko, and Crystal Scan. Backed by Sentry & Cloudflare.",
  keywords: [
    "PWHS",
    "Pass With High Score",
    "NQM Innovation Lab",
    "Universal Installer",
    "BlockAds",
    "ZephyrNG",
    "Bento Files",
    "ANeko Reborn",
    "Crystal Scan",
    "open source Android apps",
    "privacy-first apps",
    "ad-free Android apps",
    "IzzyOnDroid",
    "F-Droid",
  ],
  authors: [{ name: "PWHS Team", url: "https://github.com/pass-with-high-score" }],
  creator: "PWHS",
  publisher: "PWHS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  alternates: {
    canonical: "https://pwhs.app",
  },
  openGraph: {
    title: "PWHS — Privacy-First Open-Source Apps (1.2M+ Downloads)",
    description:
      "100% ad-free Android apps & developer utilities with 6,300+ GitHub stars. Creators of Universal Installer, BlockAds / ZephyrNG, ANeko & Crystal Scan. Backed by Sentry & Cloudflare.",
    url: "https://pwhs.app",
    siteName: "PWHS",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/logo.svg",
        width: 512,
        height: 512,
        alt: "PWHS - Privacy-First Open-Source Software Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nqm_gaming",
    title: "PWHS — Privacy-First Open-Source Apps (1.2M+ Downloads)",
    description:
      "Creators of Universal Installer, BlockAds / ZephyrNG, ANeko & Crystal Scan. Backed by Sentry & Cloudflare.",
    images: ["/logo.svg"],
    creator: "@nqm_gaming",
  },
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://pwhs.app/#organization",
      name: "PWHS",
      alternateName: ["Pass With High Score", "NQM Innovation Lab"],
      url: "https://pwhs.app",
      logo: {
        "@type": "ImageObject",
        url: "https://pwhs.app/logo.svg",
        width: 512,
        height: 512,
      },
      sameAs: [
        "https://github.com/pass-with-high-score",
        "https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab",
        "https://twitter.com/nqm_gaming",
      ],
      description:
        "Independent open-source software studio from Vietnam building 100% ad-free, privacy-first Android apps and developer tools. Backed by Sentry and Cloudflare.",
      foundingLocation: {
        "@type": "Place",
        name: "Vietnam",
      },
      sponsor: [
        { "@type": "Organization", name: "Sentry", url: "https://sentry.io" },
        { "@type": "Organization", name: "Cloudflare", url: "https://www.cloudflare.com" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://pwhs.app/#website",
      url: "https://pwhs.app",
      name: "PWHS",
      description: "Privacy-first open-source apps built for scale.",
      publisher: { "@id": "https://pwhs.app/#organization" },
      inLanguage: "en-US",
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
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <link rel="preconnect" href="https://play-lh.googleusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      >
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
