import { HeroSection } from "@/components/home/HeroSection";
import { BentoFeatures } from "@/components/home/BentoFeatures";
import { AboutSection } from "@/components/home/AboutSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Causeway Bridge — Premier Cross-Chain Protocol",
  description:
    "Experience the excellence of our trusted cross-chain bridge. Transfer tokens seamlessly between Polygon Amoy and Ethereum Sepolia.",
};

export default function HomePage() {
  return (
    <div className="space-y-6">
      <HeroSection />
      <BentoFeatures />
      <AboutSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <NewsletterBanner />
    </div>
  );
}
