"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheckIcon, CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

export function AboutSection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 container mx-auto overflow-hidden">
      {/* Watermark Text (FineX style) */}
      <div className="absolute -top-12 sm:-top-24 left-1/2 -translate-x-1/2 text-[120px] sm:text-[180px] lg:text-[220px] font-black tracking-widest uppercase watermark-text leading-none select-none -z-10 opacity-20">
        ABOUT US
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 pt-8">
        <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
          Our Foundation
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
          Get To Know More About Causeway Bridge
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          We prioritize security and speed at the heart of our cross-chain experience, offering comprehensive smart contract solutions to fulfill all your multi-chain asset transfer requirements.
        </p>
      </div>

      {/* Card Fan Visual & Badge Bar (FineX Inspired) */}
      <div className="relative max-w-4xl mx-auto mb-16">
        <div className="flex justify-center items-center gap-4 py-8">
          {/* Card 1 (Yellow) */}
          <div className="w-44 sm:w-56 h-64 sm:h-72 rounded-3xl bg-amber-200 dark:bg-amber-900/60 border border-amber-300 transform -rotate-12 hover:rotate-0 transition-transform duration-300 shadow-xl p-5 flex flex-col justify-between">
            <span className="text-xs font-bold text-amber-900 dark:text-amber-100 font-mono">CausewayToken.sol</span>
            <div className="text-amber-950 dark:text-amber-100">
              <p className="text-lg font-bold">ERC20 / ERC721</p>
              <p className="text-xs opacity-75">Minting &amp; Burning</p>
            </div>
          </div>

          {/* Card 2 (Mint) */}
          <div className="w-44 sm:w-56 h-64 sm:h-72 rounded-3xl bg-emerald-200 dark:bg-emerald-900/60 border border-emerald-300 transform -rotate-3 hover:rotate-0 transition-transform duration-300 shadow-2xl z-10 p-5 flex flex-col justify-between">
            <span className="text-xs font-bold text-emerald-900 dark:text-emerald-100 font-mono">LockAndMintV2</span>
            <div className="text-emerald-950 dark:text-emerald-100">
              <p className="text-lg font-bold">Polygon Amoy</p>
              <p className="text-xs opacity-75">Bridge Vault</p>
            </div>
          </div>

          {/* Card 3 (Coral) */}
          <div className="w-44 sm:w-56 h-64 sm:h-72 rounded-3xl bg-rose-200 dark:bg-rose-900/60 border border-rose-300 transform rotate-6 hover:rotate-0 transition-transform duration-300 shadow-xl p-5 flex flex-col justify-between">
            <span className="text-xs font-bold text-rose-900 dark:text-rose-100 font-mono">UnlockAndBurnV2</span>
            <div className="text-rose-950 dark:text-rose-100">
              <p className="text-lg font-bold">Ethereum Sepolia</p>
              <p className="text-xs opacity-75">Burn Router</p>
            </div>
          </div>
        </div>

        {/* FineX Orange Banner Badge Overlay */}
        <div className="relative z-20 max-w-xl mx-auto -mt-10 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-4 text-white shadow-xl flex flex-wrap items-center justify-around gap-4 text-center">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="h-6 w-6 text-white" />
            <span className="text-sm font-bold">100% On-Chain Proofs</span>
          </div>
          <div className="h-6 w-px bg-white/30 hidden sm:block" />
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="h-6 w-6 text-white" />
            <span className="text-sm font-bold">Audited Smart Contracts</span>
          </div>
        </div>
      </div>

      {/* Metric Counters (FineX 243K, 489M, 270% Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto border-t border-border/50 pt-12">
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-4xl sm:text-5xl font-black font-mono text-foreground tracking-tight">243K+</p>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-2">
            Total Bridge Transactions
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <p className="text-4xl sm:text-5xl font-black font-mono text-orange-500 tracking-tight">$489M+</p>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-2">
            Cross-Chain Volume Bridged
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <p className="text-4xl sm:text-5xl font-black font-mono text-foreground tracking-tight">270%</p>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-2">
            Annual Protocol Growth
          </p>
        </motion.div>
      </div>

      {/* CTA Button */}
      <div className="mt-12 text-center">
        <Button
          render={<Link href="/about" />}
          size="lg"
          className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 h-12 gap-2"
        >
          Explore Protocol Architecture
          <ArrowRightIcon className="h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
