import { BentoFeatures } from "@/components/home/BentoFeatures";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features — Causeway Bridge",
  description: "Explore the core capabilities and smart contract architecture of Causeway Bridge.",
};

export default function FeaturesPage() {
  return (
    <div className="py-8">
      <BentoFeatures />
      <NewsletterBanner />
    </div>
  );
}
