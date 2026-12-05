import type { Metadata, Viewport } from "next";

// Self-hosted fonts via @fontsource
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://handyou.in"),
  title: "HA&U — Brands, websites, content and marketing from Bengaluru",
  description:
    "HA&U is a creative agency in Bengaluru. Logo and branding, websites, UI/UX, content, social media and digital marketing, done by a small team that makes the work and then hands it over.",
  keywords: [
    "HA&U",
    "creative agency",
    "Bengaluru",
    "branding",
    "web design",
    "UI/UX",
    "content",
    "social media",
    "digital marketing",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "HA&U — Brands, websites, content and marketing from Bengaluru",
    description:
      "A small team that makes the work and then hands it over. Logo and branding, websites, UI/UX, content, social media and digital marketing.",
    url: "https://handyou.in",
    siteName: "HA&U",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "HA&U — Brands, websites, content and marketing from Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HA&U — Brands, websites, content and marketing from Bengaluru",
    description:
      "A small team that makes the work and then hands it over.",
    images: ["/og-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Skip to main content link for accessibility */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-accent focus:px-6 focus:py-3 focus:text-ink focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
