import { GeneralContactForm } from "@/components/interactive/GeneralContactForm";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/data/site-config";

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge={siteConfig.baseLocation}
        title="Contact Wayan & Bali FAQ"
        subtitle="Ask about multi-day plans, family seating, flight delays, or area pickups. Send a short message below or read common questions before your trip."
        trustChips={[
          siteConfig.operatingHours,
          "Personal WhatsApp reply",
          "Cash or bank transfer agreed in chat",
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6">
          <GeneralContactForm />
          <ContactPanel />
        </div>
      </section>

      <FaqAccordion />
    </>
  );
}
