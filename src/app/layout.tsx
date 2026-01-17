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
  title: "PWHS - We are a team!",
  description: "We make applications for us and everyone! Building apps and tools with passion from Vietnam 🇻🇳",
  keywords: ["PWHS", "app development", "open source", "Vietnam", "Android", "iOS", "Kotlin", "Swift"],
  authors: [{ name: "PWHS Team", url: "https://github.com/pass-with-high-score" }],
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
  openGraph: {
    title: "PWHS - We are a team!",
    description: "We make applications for us and everyone!",
    url: "https://pwhs.app",
    siteName: "PWHS",
    type: "website",
    images: ['/logo.svg'],
  },
  twitter: {
    card: "summary_large_image",
    title: "PWHS - We are a team!",
    description: "We make applications for us and everyone!",
    images: ['/logo.svg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} ${ibmPlexSans.variable}`}>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
