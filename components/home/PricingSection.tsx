"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckIcon, SparklesIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

const FEATURES_INCLUDED = [
  "Zero hidden protocol markup",
  "Automated Merkle proof generation",
  "Real-time block confirmation tracking",
  "Multi-wallet support (MetaMask, WalletConnect)",
  "Instant transaction toast notifications",
];

const PRICING_PLANS = [
  {
    name: "Free / Standard",
    description: "Ideal for individual Web3 users bridging testnet tokens.",
    price: "$0.00",
    period: "per transaction",
    highlight: false,
    badge: "Popular",
    features: [
      "Standard relay queue",
      "12 block confirmations",
      "Public RPC endpoints",
      "Standard gas limit",
    ],
    buttonText: "Get Started Free",
    href: "/bridge",
  },
  {
    name: "Plus / Turbo Relay",
    description: "Accelerated cross-chain execution for active DeFi traders.",
    price: "$0.25",
    period: "per transaction",
    highlight: true,
    badge: "Fastest Finality",
    features: [
      "Priority oracle relay queue",
      "3 block confirmations",
      "Dedicated RPC fallback",
      "Custom gas limit boost",
    ],
    buttonText: "Get Started Turbo",
    href: "/bridge",
  },
  {
    name: "Custom / Enterprise",
    description: "Tailored relayer nodes for dApps, DAOs, and institutional funds.",
    price: "Custom",
    period: "flexible volume pricing",
    highlight: false,
    badge: "Custom SLA",
    features: [
      "Dedicated relayer node infrastructure",
      "Sub-second event detection",
      "Custom API & WebSocket feed",
      "24/7 technical support & SLA",
    ],
    buttonText: "Contact Us",
    href: "/contact",
  },
];

export function PricingSection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 container mx-auto overflow-hidden">
      {/* Watermark Text (FineX style) */}
      <div className="absolute -top-12 sm:-top-24 left-1/2 -translate-x-1/2 text-[120px] sm:text-[180px] lg:text-[220px] font-black tracking-widest uppercase watermark-text leading-none select-none -z-10 opacity-20">
        PRICING
      </div>

      {/* Header Grid (FineX style) */}
      <div className="grid lg:grid-cols-12 gap-8 items-start mb-16 pt-8">
        <div className="lg:col-span-6 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            Priced to help you bridge and thrive
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Select the perfect execution speed and relayer priority for your cross-chain asset movements.
          </p>
        </div>

        {/* FineX Included Box */}
        <div className="lg:col-span-6 rounded-3xl bg-card border border-border/70 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <SparklesIcon className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-extrabold">Included with every Causeway account</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {FEATURES_INCLUDED.map((feat) => (
              <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <div className="h-4 w-4 rounded-full bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0">
                  <CheckIcon className="h-2.5 w-2.5 stroke-[3]" />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PRICING_PLANS.map((plan) => (
          <motion.div
            key={plan.name}
            whileHover={{ y: -4 }}
            className={`rounded-3xl p-8 flex flex-col justify-between border transition-all duration-200 ${
              plan.highlight
                ? "bg-zinc-900 text-white border-orange-500/60 shadow-2xl shadow-orange-500/10"
                : "bg-card text-foreground border-border/70 shadow-sm"
            }`}
          >
            <div>
              {/* Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full ${
                  plan.highlight ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {plan.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-xs mb-6 ${plan.highlight ? "text-zinc-400" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <span className="text-4xl font-extrabold font-mono tracking-tight">{plan.price}</span>
                <span className={`text-xs ml-2 ${plan.highlight ? "text-zinc-400" : "text-muted-foreground"}`}>
                  /{plan.period}
                </span>
              </div>

              {/* Features list */}
              <div className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs">
                    <CheckIcon className={cn("h-5 w-5 shrink-0", plan.highlight ? "text-orange-400" : "text-orange-500")} />
                    <span className={plan.highlight ? "text-zinc-300" : "text-foreground"}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              render={<Link href={plan.href} />}
              className={`w-full h-11 rounded-full font-semibold text-xs gap-2 ${
                plan.highlight
                  ? "bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-500/20"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
            >
              {plan.buttonText}
              <ArrowRightIcon className="h-5 w-5" />
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
