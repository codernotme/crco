"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StarIcon, ArrowRightIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";

export function TestimonialsSection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 container mx-auto overflow-hidden">
      {/* Watermark Text (FineX style) */}
      <div className="absolute -top-12 sm:-top-24 left-1/2 -translate-x-1/2 text-[100px] sm:text-[160px] lg:text-[200px] font-black tracking-widest uppercase watermark-text leading-none select-none -z-10 opacity-20">
        TESTIMONIALS
      </div>

      <div className="max-w-5xl mx-auto pt-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Testimonial Card Visual (FineX style with photo & spotlight) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 p-8 shadow-2xl overflow-hidden">
              <div className="flex items-center gap-1 mb-4 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>

              <ChatBubbleBottomCenterTextIcon className="h-16 w-16 text-amber-400/50 mb-2" />

              <p className="text-sm sm:text-base font-semibold text-amber-950 dark:text-amber-100 leading-relaxed mb-6">
                "Causeway Bridge completely eliminated our cross-chain friction. The automated LockAndMint smart contracts and Merkle proof verifier give our team 100% confidence."
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-amber-300/40">
                <div className="h-12 w-12 rounded-full bg-amber-950 text-amber-100 flex items-center justify-center font-bold text-lg">
                  EA
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-amber-950 dark:text-amber-100">Elena Rostova</h4>
                  <p className="text-xs text-amber-900/70 dark:text-amber-200/70">Lead DeFi Architect @ Apex Labs</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Headline & CTA Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
              User Satisfaction
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Join 15,000+ builders who trust Causeway with their cross-chain liquidity
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              From individual crypto traders to enterprise protocol treasuries, Causeway delivers sub-3-minute finality and zero asset lock-ups across Ethereum Sepolia &amp; Polygon Amoy.
            </p>

            {/* FineX Style Light Violet Callout Box */}
            <div className="rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-indigo-950 dark:text-indigo-200 uppercase tracking-wider">Overall Trust Rating</p>
                <p className="text-2xl font-extrabold text-indigo-900 dark:text-indigo-100 font-mono">4.9 / 5.0 Rating</p>
              </div>

              <Button
                render={<Link href="/about" />}
                className="rounded-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold px-6 h-11 gap-2 shadow-md"
              >
                <span>See Protocol Audit</span>
                <div className="h-6 w-6 rounded-full bg-amber-950 text-amber-100 flex items-center justify-center">
                  <ArrowRightIcon className="h-5 w-5" />
                </div>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
