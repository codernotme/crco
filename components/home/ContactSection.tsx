"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { PaperAirplaneIcon, CheckCircleIcon, ShieldCheckIcon, BoltIcon } from "@heroicons/react/24/outline";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill out all fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Message sent! Our bridge team will contact you shortly.");
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 container mx-auto overflow-hidden">
      {/* Watermark Text (FineX style) */}
      <div className="absolute -top-12 sm:-top-24 left-1/2 -translate-x-1/2 text-[100px] sm:text-[160px] lg:text-[200px] font-black tracking-widest uppercase watermark-text leading-none select-none -z-10 opacity-20">
        CONTACT US
      </div>

      <div className="max-w-5xl mx-auto pt-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            Start Bridging with Causeway — Connect with Us
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Have questions about custom node deployment, relayer integration, or gas limits? We are here to help.
          </p>
        </div>

        {/* Contact Container (FineX split form & asset style) */}
        <div className="rounded-3xl bg-card border border-border/70 p-6 sm:p-10 shadow-xl grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Form Column */}
          <div className="lg:col-span-7 space-y-6">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircleIcon className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold">Message Delivered</h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  Thank you for reaching out to Causeway Bridge. An engineer will respond to {email} within 2 hours.
                </p>
                <Button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  variant="outline"
                  className="rounded-full text-xs font-semibold"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Satoshi Nakamoto"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-2xl bg-muted/30 border-border/60 text-sm px-4 focus-visible:ring-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="satoshi@web3.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-2xl bg-muted/30 border-border/60 text-sm px-4 focus-visible:ring-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Message
                  </Label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Describe your cross-chain integration or support inquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-2xl bg-muted/30 border border-border/60 text-sm p-4 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:outline-none transition-all resize-none"
                  />
                </div>

                {/* FineX Dark Pill Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-orange-500 dark:hover:bg-orange-600 font-semibold gap-2 shadow-lg"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Right Visual Graphic Stack (FineX Graphic Illustration) */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center relative">
            <div className="relative w-full max-w-xs h-80 rounded-3xl bg-gradient-to-br from-amber-100 via-amber-200 to-orange-200 dark:from-zinc-900 dark:to-zinc-800 border border-amber-300/40 p-6 flex flex-col justify-between shadow-xl">
              <div className="flex justify-between items-center text-amber-950 dark:text-amber-100">
                <span className="text-xs font-bold uppercase font-mono">Causeway Support</span>
                <ShieldCheckIcon className="h-12 w-12 text-orange-500" />
              </div>

              <div className="space-y-3 bg-white/80 dark:bg-black/50 backdrop-blur-md rounded-2xl p-4 border border-white/60">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                  <BoltIcon className="h-5 w-5" />
                  <span>24/7 Relayer Monitoring</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Our core engineers monitor lock &amp; burn events around the clock across Polygon Amoy &amp; Ethereum Sepolia.
                </p>
              </div>

              <div className="flex justify-between items-center text-xs font-bold text-amber-950 dark:text-amber-100">
                <span>Response Time</span>
                <span className="font-mono text-orange-600 dark:text-orange-400">&lt; 2 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
