# Causeway Bridge

Causeway Bridge is a trustless, decentralized cross-chain token bridge powering fast asset transfers between EVM-compatible networks, such as Polygon Amoy and Ethereum Sepolia.

Built with **Next.js 16 (App Router)**, **shadcn/ui**, and **wagmi**, Causeway provides a seamless and secure developer and user experience for multi-chain liquidity movement.

## Features
- **Trustless Transfers**: Employs cryptographic proof verification via LockAndMint / UnlockAndBurn patterns.
- **Sub-3-minute Finality**: Experience rapid asset bridging with no centralized holds or optimistic rollups challenge periods.
- **Modern Tech Stack**: React, Next.js App Router, Tailwind CSS, shadcn/ui, and Wagmi/Viem.
- **Fully Open Source**: Community-driven and fully extensible for enterprise protocol treasuries and individual traders.

## Quick Start

### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
git clone https://github.com/causeway-bridge/causeway.git
cd causeway
npm install
```

### Environment Setup
Copy the example environment file and fill in your WalletConnect Project ID and other required RPC endpoints:
```bash
cp .env.example .env.local
```

### Run Locally
```bash
npm run dev
```
Navigate to `http://localhost:3000` to see the application in action.

## Project Structure
- `app/` - Next.js App Router pages and layouts.
- `components/` - React components, separated by feature area (home, bridge, layout, ui).
- `hooks/` - Custom Wagmi hooks for smart contract interactions.
- `lib/` - Shared utilities, wagmi config, and token configurations.

## Contributing
We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
