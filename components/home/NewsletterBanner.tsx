"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowsRightLeftIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to Causeway Protocol updates!");
    setEmail("");
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 my-16">
      <div className="rounded-3xl bg-zinc-950 text-white p-8 sm:p-12 border border-zinc-800 shadow-2xl relative overflow-hidden">
        {/* Background Accent Glow */}
        <div aria-hidden className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-orange-500/10 blur-[100px] pointer-events-none" />

        <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 text-orange-400 px-3.5 py-1 text-xs font-bold border border-orange-500/30">
              <ArrowsRightLeftIcon className="h-5 w-5" />
              <span>Causeway Protocol Digest</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Keep up with the latest
            </h3>

            <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Get weekly insights on cross-chain security, testnet updates, gas optimization techniques, and new EVM chain deployments.
            </p>
          </div>

          {/* Right Subscribe Form (FineX style input + orange button) */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 bg-zinc-900/90 p-2 rounded-2xl sm:rounded-full border border-zinc-800">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white transition-colors shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 shrink-0"
              >
                <span>Subscribe</span>
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
