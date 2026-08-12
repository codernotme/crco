import { ShieldCheckIcon, BoltIcon, GlobeAltIcon, CpuChipIcon, LockClosedIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

const FEATURES = [
  {
    icon: ShieldCheckIcon,
    title: "Secure by Design",
    description:
      "Reentrancy protection, proof verification, and role-based access control in all bridge contracts.",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: BoltIcon,
    title: "Fast Transfers",
    description:
      "Optimized oracle relay with 12-block confirmation window for reliable cross-chain finality.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    icon: GlobeAltIcon,
    title: "Multi-Chain",
    description:
      "Expanding to more EVM-compatible networks. Currently live on Polygon Amoy and Ethereum Sepolia.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: CpuChipIcon,
    title: "Oracle Verified",
    description:
      "BridgeOracle validates cross-chain events. BridgeValidator provides Merkle proof verification.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: LockClosedIcon,
    title: "Lock & Mint",
    description:
      "Tokens are locked on the source chain and equivalent tokens minted on the destination chain.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: CheckCircleIcon,
    title: "Proof Verification",
    description:
      "Every transfer can be independently verified on-chain via cryptographic Merkle proofs.",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
  },
];

export function FeatureGrid() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-3">Why Causeway Bridge?</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Built with security and reliability as the foundation, not an
          afterthought.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
          <div
            key={title}
            className="rounded-xl border border-border/40 bg-card/50 p-5 hover:border-border/80 hover:bg-card/80 transition-all duration-200 group"
          >
            <div
              className={`inline-flex items-center justify-center h-10 w-10 rounded-lg ${bg} mb-4`}
            >
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <h3 className="font-semibold mb-1.5">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
