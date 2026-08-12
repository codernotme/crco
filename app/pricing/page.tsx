import { PricingSection } from "@/components/home/PricingSection";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Gas Tiers — Causeway Bridge",
  description: "Transparent relay pricing and gas tier options for Causeway cross-chain transactions.",
};

export default function PricingPage() {
  return (
    <div className="py-8">
      <PricingSection />
      <NewsletterBanner />
    </div>
  );
}
