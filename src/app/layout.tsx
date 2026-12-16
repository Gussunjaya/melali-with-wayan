import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { AppProviders } from "@/components/layout/AppProviders";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyWhatsAppCTA } from "@/components/layout/StickyWhatsAppCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { MetaPixelScript } from "@/components/tracking/MetaPixelScript";
import { PixelRouteTracker } from "@/components/tracking/PixelRouteTracker";
import { siteConfig } from "@/data/site-config";
import { buildLocalBusinessSchema, getSiteUrl } from "@/lib/seo-schema";
import "./globals.css";

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-latin-wght-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F2EA",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Ubud Private Driver & Bali Tour Guide | Melali With Wayan",
    template: "%s",
  },
  description:
    "Book directly with Wayan, your local Ubud private driver and Bali tour guide in a clean air-conditioned Suzuki APV. Honest quotes on WhatsApp.",
  applicationName: siteConfig.brandName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <JsonLd data={buildLocalBusinessSchema()} />
        <MetaPixelScript />
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-kamboja"
          >
            Skip to main content
          </a>
          <Suspense fallback={null}>
            <PixelRouteTracker />
          </Suspense>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <StickyWhatsAppCTA />
        </AppProviders>
      </body>
    </html>
  );
}
