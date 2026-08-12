"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, ArrowsRightLeftIcon, ShieldCheckIcon, SparklesIcon, LockClosedIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-6 container mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Tag pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
            <SparklesIcon className="h-4 w-4 text-orange-500" />
            <span>Next-Gen Cross-Chain Protocol</span>
          </div>

          {/* Main Headline (FineX style) */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Experience the Excellence of Our{" "}
            <span className="relative inline-block text-orange-500">
              Trusted Cross-Chain
              <span className="absolute -bottom-1 left-0 right-0 h-2 bg-orange-200/50 dark:bg-orange-950/50 -z-10 rounded-sm" />
            </span>{" "}
            Bridge Infrastructure
          </h1>

          {/* Subhead */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A transparent and secure bridge environment to transfer your assets seamlessly across Polygon Amoy & Ethereum Sepolia with minimal gas and cryptographic Merkle proof verification.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              render={<Link href="/bridge" />}
              size="lg"
              className="h-12 px-7 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25 gap-2"
            >
              <ArrowsRightLeftIcon className="h-5 w-5" />
              Launch Bridge
              <ArrowRightIcon className="h-5 w-5" />
            </Button>

            <Button
              render={<Link href="/about" />}
              variant="outline"
              size="lg"
              className="h-12 px-7 rounded-full border-border/80 text-foreground hover:bg-muted font-semibold gap-2"
            >
              <span>Contract Docs</span>
              <ArrowRightIcon className="h-4 w-4 -rotate-45" />
            </Button>
          </div>

          {/* Avatar / Proof Metric Card (FineX Style) */}
          <div className="pt-6 flex items-center gap-4 border-t border-border/40">
            <div className="flex -space-x-3 overflow-hidden">
              <div className="inline-block h-10 w-10 rounded-full ring-2 ring-background bg-amber-400 flex items-center justify-center font-bold text-xs text-amber-950">
                ETH
              </div>
              <div className="inline-block h-10 w-10 rounded-full ring-2 ring-background bg-purple-500 flex items-center justify-center font-bold text-xs text-white">
                MATIC
              </div>
              <div className="inline-block h-10 w-10 rounded-full ring-2 ring-background bg-teal-400 flex items-center justify-center font-bold text-xs text-teal-950">
                CSWY
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold text-foreground font-mono">15 Million+</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-600 dark:text-green-400">
                  +24.5%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Tokens bridged securely across testnets with 0% asset loss.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Graphical Stack Column (FineX Inspired Card Stack) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Card Stack Container */}
          <div className="relative w-full max-w-md aspect-[4/5] flex items-center justify-center">
            {/* Background Graphic Card 3 (Coral/Salmon) */}
            <div className="absolute top-4 right-4 w-72 h-80 rounded-3xl bg-rose-400/90 dark:bg-rose-900/40 transform rotate-12 shadow-xl border border-rose-300/30 p-6 flex flex-col justify-between text-white">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80">Sepolia Network</span>
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold font-mono">0.001 ETH</p>
                <p className="text-xs opacity-75">Average Bridge Fee</p>
              </div>
            </div>

            {/* Background Graphic Card 2 (Mint Green) */}
            <div className="absolute top-8 left-2 w-72 h-80 rounded-3xl bg-emerald-300/90 dark:bg-emerald-950/60 transform -rotate-6 shadow-xl border border-emerald-300/40 p-6 flex flex-col justify-between text-emerald-950 dark:text-emerald-100">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80">Polygon Amoy</span>
                <LockClosedIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold font-mono">100% Lock&Mint</p>
                <p className="text-xs opacity-75 font-mono">LockAndMintV2.sol</p>
              </div>
            </div>

            {/* Foreground Card 1 (Warm Gold / Pastel fineX style) */}
            <div className="relative z-10 w-80 h-96 rounded-3xl bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300 dark:from-amber-900 dark:to-amber-950 p-6 shadow-2xl border border-amber-300/50 flex flex-col justify-between text-amber-950 dark:text-amber-100">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-800 dark:text-amber-300">Live Bridge Rate</span>
                  <h3 className="text-xl font-extrabold mt-1">Causeway Protocol</h3>
                </div>
                <div className="h-10 w-10 rounded-2xl bg-amber-950 text-white flex items-center justify-center shadow-md">
                  <ArrowsRightLeftIcon className="h-5 w-5" />
                </div>
              </div>

              {/* Central Widget Display */}
              <div className="bg-white/80 dark:bg-black/40 backdrop-blur-md rounded-2xl p-4 space-y-3 shadow-inner border border-white/50">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-muted-foreground">Source Balance</span>
                  <span className="font-mono font-bold text-foreground">1,250.00 CSWY</span>
                </div>
                <div className="h-1.5 w-full bg-amber-200 dark:bg-amber-800 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 w-[78%]" />
                </div>
                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    Oracle Verified
                  </span>
                  <span className="font-mono text-muted-foreground">~12 Blocks</span>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300">Security Rating</p>
                  <p className="text-lg font-extrabold font-mono">AAA+ (Audited)</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-950 text-amber-100 text-xs font-bold">
                  Instant Relay
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
