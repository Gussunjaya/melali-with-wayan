import type { Metadata } from "next";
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
          <Suspense fallback={null}>
            <PixelRouteTracker />
          </Suspense>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyWhatsAppCTA />
        </AppProviders>
      </body>
    </html>
  );
}
