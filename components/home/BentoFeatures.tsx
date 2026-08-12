"use client";

import { motion } from "framer-motion";
import { LockClosedIcon, ChartBarIcon, GlobeAltIcon, ScaleIcon, ShieldCheckIcon, CodeBracketIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

export function BentoFeatures() {
  return (
    <section className="relative py-20 px-4 sm:px-6 container mx-auto overflow-hidden">
      {/* FineX Watermark Outline Background */}
      <div className="absolute -top-12 sm:-top-24 left-1/2 -translate-x-1/2 text-[120px] sm:text-[180px] lg:text-[220px] font-black tracking-widest uppercase watermark-text leading-none select-none -z-10 opacity-20">
        FEATURES
      </div>

      {/* Section Header (FineX Split Column style) */}
      <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 pt-8">
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Core Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mt-2">
            Feel the best experience with our features
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Empower Web3 users, DeFi traders, and smart contracts to achieve seamless liquidity and trustless asset bridging.
          </p>
        </div>
      </div>

      {/* Asymmetric Bento Grid (FineX Inspired) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Bento Card 1: Warm Gold (Lock & Mint) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-6 lg:col-span-5 rounded-3xl bg-amber-100 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800/50 p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden"
        >
          <div>
            <div className="h-10 w-10 rounded-2xl bg-amber-950 text-amber-100 flex items-center justify-center font-bold mb-6">
              <LockClosedIcon className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-bold text-amber-950 dark:text-amber-100 mb-3">
              Orders and lock-and-mint transfers, smooth and secure.
            </h3>
            <p className="text-sm text-amber-900/80 dark:text-amber-200/80 leading-relaxed">
              Lock tokens on Polygon Amoy or Sepolia with 1:1 backed minting on the destination chain. Fully automated relayer integration.
            </p>
          </div>

          {/* Micro Card Graphic */}
          <div className="mt-6 bg-white/90 dark:bg-black/50 backdrop-blur-md rounded-2xl p-4 border border-amber-300/40 shadow-lg">
            <div className="flex justify-between items-center text-xs font-bold text-amber-950 dark:text-amber-100 mb-2">
              <span>LockAndMintV2.sol</span>
              <span className="text-emerald-600">Active</span>
            </div>
            <div className="flex items-center justify-between font-mono text-sm pt-1">
              <span>100.00 CSWY</span>
              <span className="text-xs text-muted-foreground">Polygon → Sepolia</span>
            </div>
          </div>
        </motion.div>

        {/* Bento Card 2: Lavender / Soft Blue (Cross-Chain Analytics) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-6 lg:col-span-7 rounded-3xl bg-indigo-100 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/50 p-8 flex flex-col justify-between min-h-[380px] relative overflow-hidden"
        >
          <div>
            <div className="h-10 w-10 rounded-2xl bg-indigo-950 text-indigo-100 flex items-center justify-center font-bold mb-6">
              <ChartBarIcon className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-bold text-indigo-950 dark:text-indigo-100 mb-3">
              Personalized Cross-Chain Analytics &amp; Gas Engine.
            </h3>
            <p className="text-sm text-indigo-900/80 dark:text-indigo-200/80 max-w-md leading-relaxed">
              Real-time gas estimation, slippage calculations, and block confirmation metrics updated live via TanStack Query.
            </p>
          </div>

          {/* Micro Analytics Chart Card */}
          <div className="mt-6 bg-white/90 dark:bg-black/50 backdrop-blur-md rounded-2xl p-4 border border-indigo-300/40 shadow-lg grid sm:grid-cols-3 gap-4 text-center">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Gas Savings</p>
              <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-300 font-mono">-42%</p>
            </div>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Finality</p>
              <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-300 font-mono">~3 min</p>
            </div>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Uptime</p>
              <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-300 font-mono">99.9%</p>
            </div>
          </div>
        </motion.div>

        {/* Bento Card 3: Light Purple Full-Width Card (Global Node Network) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-12 rounded-3xl bg-purple-100 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800/40 p-8 grid md:grid-cols-12 gap-8 items-center"
        >
          <div className="md:col-span-6 space-y-4">
            <div className="h-10 w-10 rounded-2xl bg-purple-950 text-purple-100 flex items-center justify-center font-bold">
              <GlobeAltIcon className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-bold text-purple-950 dark:text-purple-100">
              Free Transfer &amp; Instant Relays Across Testnet Nodes.
            </h3>
            <p className="text-sm text-purple-900/80 dark:text-purple-200/80 leading-relaxed">
              Our decentralized validator set monitors lock events on Amoy and triggers automated cryptographic minting on Sepolia without centralized intermediaries.
            </p>
          </div>

          <div className="md:col-span-6 flex justify-center">
            <div className="w-full max-w-md h-36 rounded-2xl bg-white/80 dark:bg-black/40 border border-purple-300/40 p-4 flex items-center justify-around relative">
              <div className="flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-purple-600 animate-ping mb-1" />
                <span className="text-xs font-bold font-mono">Amoy Node</span>
                <span className="text-[10px] text-muted-foreground">Chain ID 80002</span>
              </div>
              <div className="h-0.5 w-24 bg-gradient-to-r from-purple-500 via-orange-500 to-indigo-500 relative">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-orange-500" />
              </div>
              <div className="flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-indigo-600 animate-ping mb-1" />
                <span className="text-xs font-bold font-mono">Sepolia Node</span>
                <span className="text-[10px] text-muted-foreground">Chain ID 11155111</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bento Card 4: Mint Green (Balance Matrix) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-4 rounded-3xl bg-teal-100 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/40 p-6 flex flex-col justify-between min-h-[280px]"
        >
          <div>
            <div className="h-9 w-9 rounded-xl bg-teal-950 text-teal-100 flex items-center justify-center font-bold mb-4">
              <ScaleIcon className="h-5 w-5" />
            </div>
            <h4 className="text-xl font-bold text-teal-950 dark:text-teal-100 mb-2">
              Real-time Multi-Chain Balance Matrix
            </h4>
            <p className="text-xs text-teal-900/80 dark:text-teal-200/80 leading-relaxed">
              Track token balances across Polygon Amoy and Sepolia simultaneously in a single unified dashboard.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-teal-300/40 flex justify-between items-center text-xs font-mono font-bold text-teal-950 dark:text-teal-100">
            <span>Multi-RPC Sync</span>
            <span className="text-teal-700 dark:text-teal-300">wagmi v3</span>
          </div>
        </motion.div>

        {/* Bento Card 5: Soft Coral / Red (Merkle Proofs) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-4 rounded-3xl bg-rose-100 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/40 p-6 flex flex-col justify-between min-h-[280px]"
        >
          <div>
            <div className="h-9 w-9 rounded-xl bg-rose-950 text-rose-100 flex items-center justify-center font-bold mb-4">
              <ShieldCheckIcon className="h-5 w-5" />
            </div>
            <h4 className="text-xl font-bold text-rose-950 dark:text-rose-100 mb-2">
              Automated Merkle Proof Verification
            </h4>
            <p className="text-xs text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
              BridgeValidator verifies cryptographic proofs on-chain, guaranteeing 100% trustless execution.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-rose-300/40 flex justify-between items-center text-xs font-mono font-bold text-rose-950 dark:text-rose-100">
            <span>BridgeValidator.sol</span>
            <span className="text-rose-700 dark:text-rose-300">Verified</span>
          </div>
        </motion.div>

        {/* Bento Card 6: Dark Card (Contract Architecture) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="md:col-span-4 rounded-3xl bg-zinc-900 text-zinc-100 border border-zinc-800 p-6 flex flex-col justify-between min-h-[280px]"
        >
          <div>
            <div className="h-9 w-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold mb-4">
              <CodeBracketIcon className="h-5 w-5" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">
              Smart Contract Architecture &amp; Security
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              19 modular Solidity contracts featuring ReentrancyGuard, Pausable emergency switches, and role-based access.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center text-xs font-mono">
            <span className="text-zinc-400">View Solidity Source</span>
            <ArrowTopRightOnSquareIcon className="h-4 w-4 text-orange-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
