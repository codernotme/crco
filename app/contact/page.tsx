import { ContactSection } from "@/components/home/ContactSection";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Causeway Bridge",
  description: "Get in touch with the Causeway Protocol engineering team for custom node deployment and support.",
};

export default function ContactPage() {
  return (
    <div className="py-8">
      <ContactSection />
      <NewsletterBanner />
    </div>
  );
}
