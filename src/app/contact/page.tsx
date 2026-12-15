import { GeneralContactForm } from "@/components/interactive/GeneralContactForm";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/seo-schema";

export const metadata = buildMetadata({
  title: "Contact Wayan & Bali Private Driver FAQ | Melali With Wayan",
  description:
    "Message Wayan directly in Ubud or read Bali private driver FAQs on WhatsApp quotes, cash or bank transfer payment, included items, and DPS flight delays.",
  path: "/contact",
  image: "/images/hero/ubud-terraces.jpg",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(faqs)} />
      <PageHero
        kicker={siteConfig.baseLocation}
        title="Contact Wayan & Bali FAQ"
        subtitle="Ask about multi-day plans, family seating, flight delays, or area pickups. Send a short message below or read common questions before your trip."
        metaItems={[
          siteConfig.operatingHours,
          "Personal WhatsApp reply",
          "Cash or bank transfer agreed in chat",
        ]}
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6">
          <GeneralContactForm />
          <ContactPanel />
        </div>
      </section>

      <FaqAccordion />
    </>
  );
}
