import type { Metadata } from "next";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Causeway Bridge — Cross-Chain Token Bridge",
    template: "%s | Causeway Bridge",
  },
  description:
    "Securely bridge tokens and NFTs across blockchain networks with Causeway Bridge. Fast, trustless, and decentralized cross-chain transfers.",
  keywords: [
    "bridge",
    "cross-chain",
    "web3",
    "crypto",
    "defi",
    "causeway",
  ],
  openGraph: {
    title: "Causeway Bridge",
    description: "Secure cross-chain token bridge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        spaceGrotesk.variable,
        "font-sans",
      )}
    >
      <body className="min-h-screen bg-background text-foreground flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
