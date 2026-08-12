import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-border/40">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
              <Logo size="md" />
            </Link>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              Causeway Bridge is a trustless, decentralized cross-chain token bridge powering fast asset transfers between Polygon Amoy &amp; Ethereum Sepolia.
            </p>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-7 grid grid-cols-3 gap-6">
            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-foreground">Navigation</h5>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><Link href="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
                <li><Link href="/features" className="hover:text-orange-500 transition-colors">Features</Link></li>
                <li><Link href="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
                <li><Link href="/pricing" className="hover:text-orange-500 transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-foreground">Protocol</h5>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><Link href="/bridge" className="hover:text-orange-500 transition-colors">Launch Bridge</Link></li>
                <li><Link href="/explorer" className="hover:text-orange-500 transition-colors">Explorer</Link></li>
                <li><Link href="/history" className="hover:text-orange-500 transition-colors">Tx History</Link></li>
                <li><Link href="/contact" className="hover:text-orange-500 transition-colors">Support</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-foreground">Networks</h5>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><span>Polygon Amoy (80002)</span></li>
                <li><span>Ethereum Sepolia (11155111)</span></li>
                <li><span className="text-emerald-500 font-semibold">● All Nodes Operational</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Causeway Protocol. Inspired by FineX Design. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <Link href="https://github.com/causeway-bridge/causeway" target="_blank" className="hover:text-foreground transition-colors">
              <span className="font-bold">GH</span>
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              <span className="font-bold">X</span>
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              <span className="font-bold">DC</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
