import type { Metadata } from "next";
import localFont from "next/font/local";
import { AppProviders } from "@/components/layout/AppProviders";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyWhatsAppCTA } from "@/components/layout/StickyWhatsAppCTA";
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
  title: "Ubud Private Driver & Bali Tour Guide | Melali With Wayan",
  description:
    "Explore Bali directly with Wayan, your local Ubud private driver and tour guide in a clean air-conditioned Suzuki APV. Quote-based via WhatsApp.",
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
        <AppProviders>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyWhatsAppCTA />
        </AppProviders>
      </body>
    </html>
  );
}
