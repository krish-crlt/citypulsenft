<p align="center">
  <img src="assets/banner.png" alt="CityPulseNFT Banner" width="100%" />
</p>

<h1 align="center">🏙️ CityPulseNFT</h1>
<h3 align="center"><em>Urban Moments. On Chain. ⚡</em></h3>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Solidity-0.8.20-363636?style=for-the-badge&logo=solidity&logoColor=white" alt="Solidity" />
  <img src="https://img.shields.io/badge/NERO_Chain-Testnet-FF5F1F?style=for-the-badge" alt="NERO Chain" />
  <img src="https://img.shields.io/badge/ERC--721-NFT-00FFFF?style=for-the-badge&logo=ethereum&logoColor=white" alt="ERC-721" />
  <img src="https://img.shields.io/badge/Stability_AI-SDXL_1.0-8B5CF6?style=for-the-badge" alt="Stability AI" />
  <img src="https://img.shields.io/badge/IPFS-Pinata-E4405F?style=for-the-badge&logo=ipfs&logoColor=white" alt="IPFS" />
</p>

<p align="center">
  A revolutionary Web3 dApp that transforms human observations of city life into unique, AI-generated NFT artifacts permanently etched on the NERO blockchain.
</p>

---

## 📡 Overview

**CityPulseNFT** bridges the gap between physical urban experiences and digital permanence. Using **Stability AI's SDXL 1.0** engine, the platform synthesizes raw human descriptions of city moments — from neon-drenched Tokyo streets to bustling Mumbai markets — into high-fidelity digital artifacts minted as ERC-721 tokens on the **NERO Chain**.

Every "Pulse" is more than a token — it's a window into the soul of a city, powered by the synergy of artificial intelligence, decentralized storage, and blockchain technology.

### ✨ Key Features

| Feature | Description |
|:---|:---|
| 🎨 **AI Image Synthesis** | Stability AI (SDXL 1.0) generates unique visuals from text descriptions |
| 🔗 **On-Chain Minting** | ERC-721 NFTs minted directly on NERO Chain (Chain ID: `689`) |
| 📌 **Decentralized Storage** | Images & metadata pinned to IPFS via Pinata for permanent availability |
| 📡 **Consciousness Feed** | Live global stream of minted urban pulses with city activity stats |
| 🦊 **MetaMask Integration** | Persistent wallet sessions with automatic NERO network switching |
| ⚡ **Server-Side Pipeline** | Next.js 16 Server Actions handle AI generation & IPFS pinning — no CORS issues |
| 🌐 **Fully Responsive** | Glassmorphic dark UI optimized for mobile and desktop |

---

## 🏗️ System Architecture

<p align="center">
  <img src="assets/architecture.png" alt="System Architecture" width="90%" />
</p>

### Data Flow

```
┌─────────────┐     ┌──────────────────┐     ┌───────────────┐     ┌─────────────┐
│  User Input  │────▶│  Server Actions   │────▶│  Stability AI  │────▶│  AI Image    │
│  (Description│     │  (Next.js 16)     │     │  (SDXL 1.0)   │     │  Generated   │
│   + City)    │     └──────────────────┘     └───────────────┘     └──────┬──────┘
└─────────────┘                                                           │
                                                                          ▼
┌─────────────┐     ┌──────────────────┐     ┌───────────────┐     ┌─────────────┐
│  NFT Minted  │◀───│  Smart Contract   │◀───│  Token URI     │◀───│  Pinata IPFS │
│  on NERO     │     │  (ERC-721)        │     │  (Metadata)    │     │  Pinning     │
│  Chain       │     └──────────────────┘     └───────────────┘     └─────────────┘
└──────┬──────┘
       │
       ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                        📡 Consciousness Feed (Live Global Stream)                │
│     API Route → NERO Chain RPC → Fetch Metadata from IPFS → Render PulseCards    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center"><strong>Layer</strong></td>
    <td align="center"><strong>Technology</strong></td>
    <td align="center"><strong>Purpose</strong></td>
  </tr>
  <tr>
    <td>Frontend</td>
    <td>Next.js 16, React 19, Tailwind CSS 4</td>
    <td>App Router, responsive UI with glassmorphic dark theme</td>
  </tr>
  <tr>
    <td>Blockchain</td>
    <td>NERO Chain (Testnet), Ethers.js v6</td>
    <td>ERC-721 smart contract interaction &amp; wallet management</td>
  </tr>
  <tr>
    <td>Smart Contract</td>
    <td>Solidity 0.8.20, OpenZeppelin v5</td>
    <td>Gas-optimized ERC-721 with city metadata &amp; timestamps</td>
  </tr>
  <tr>
    <td>AI Engine</td>
    <td>Stability AI (SDXL 1.0)</td>
    <td>Text-to-image synthesis for urban moment visuals</td>
  </tr>
  <tr>
    <td>Storage</td>
    <td>IPFS via Pinata</td>
    <td>Permanent decentralized file &amp; metadata storage</td>
  </tr>
  <tr>
    <td>Language</td>
    <td>TypeScript</td>
    <td>End-to-end type safety across frontend &amp; server actions</td>
  </tr>
</table>

---

## 📂 Project Structure

```
citypulsenft/
├── app/
│   ├── page.tsx              # Landing page — hero, pipeline flow, CTAs
│   ├── layout.tsx            # Root layout with global fonts & metadata
│   ├── globals.css           # Design system (Tailwind theme, glass, neon utilities)
│   ├── actions.ts            # Server Actions (AI synthesis + IPFS upload pipeline)
│   ├── create/
│   │   └── page.tsx          # Pulse creation hub — form, preview, minting UX
│   ├── feed/
│   │   └── page.tsx          # Consciousness Feed — live NFT gallery + city stats
│   └── api/
│       └── feed/             # API route — server-side chain reads + IPFS resolution
├── components/
│   ├── WalletConnect.tsx     # MetaMask connection with session persistence
│   ├── PulseForm.tsx         # Multi-phase form (describe → synthesize → preview → mint)
│   ├── PulsePreview.tsx      # Full-bleed image preview with IPFS confirmation
│   ├── PulseCard.tsx         # NFT card for the feed grid
│   └── Loader.tsx            # Animated loading indicator
├── contract/
│   └── CityPulseNFT.sol      # Solidity ERC-721 smart contract
├── lib/
│   ├── ethers.ts             # Wallet connection, NERO network config
│   ├── contract.ts           # Smart contract interaction helpers
│   ├── abi.ts                # Contract ABI definition
│   ├── ipfs.ts               # Pinata IPFS upload utilities
│   ├── types.ts              # Shared TypeScript interfaces
│   └── global.d.ts           # Window.ethereum type declarations
└── public/                   # Static assets (SVG icons)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **MetaMask** browser extension
- **NERO Chain Testnet** configured in MetaMask (Chain ID: `689`)

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Stability AI
STABILITY_API_KEY=your_stability_ai_key

# Pinata IPFS
PINATA_JWT=your_pinata_jwt_token

# NERO Chain
NEXT_PUBLIC_CONTRACT_ADDRESS=0x9d8709A48470AeCA9681297aAEE16301cEebEc56
NEXT_PUBLIC_NERO_RPC=https://testnet-rpc.nerochain.io
```

### Installation & Launch

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Navigate to **http://localhost:3000** to access the platform.

---

## 🔗 Smart Contract

Deployed on **NERO Chain Testnet** at:

```
0x9d8709A48470AeCA9681297aAEE16301cEebEc56
```

### Contract Interface

| Function | Description |
|:---|:---|
| `mintPulse(tokenURI, city)` | Mints a new CityPulse NFT with IPFS metadata and city tag |
| `getTimestamp(tokenId)` | Returns the block timestamp when a pulse was minted |
| `getCity(tokenId)` | Returns the city associated with a specific pulse |
| `cityMintCount(city)` | Returns the total number of pulses minted for a city |
| `tokenCounter()` | Returns the total number of pulses minted globally |

---

## 🧩 How It Works

<table>
  <tr>
    <td align="center"><h3>01</h3></td>
    <td align="center"><h3>02</h3></td>
    <td align="center"><h3>03</h3></td>
    <td align="center"><h3>04</h3></td>
  </tr>
  <tr>
    <td align="center"><strong>Describe</strong></td>
    <td align="center"><strong>Synthesize</strong></td>
    <td align="center"><strong>Uplink</strong></td>
    <td align="center"><strong>Emit</strong></td>
  </tr>
  <tr>
    <td align="center">Input your urban moment description and select a city</td>
    <td align="center">Stability AI creates a unique visual masterpiece from your words</td>
    <td align="center">Image & metadata permanently pinned to IPFS via Pinata</td>
    <td align="center">NFT minted on NERO Chain — your pulse is now on-chain forever</td>
  </tr>
</table>

---

## 🗺️ Roadmap

| Phase | Feature | Status |
|:---:|:---|:---:|
| ✅ | AI-powered image synthesis (SDXL 1.0) | Complete |
| ✅ | ERC-721 minting on NERO Chain | Complete |
| ✅ | IPFS storage via Pinata | Complete |
| ✅ | Consciousness Feed with city analytics | Complete |
| ✅ | Persistent MetaMask sessions | Complete |
| 🔜 | Mobile-native geofencing & AR capabilities | Planned |
| 🔜 | Location-Locked Pulses (proof-of-presence) | Planned |
| 🔜 | City DAO governance for collective aesthetics | Planned |
| 🔜 | Mainnet deployment with Synthesis Fee model | Planned |
| 🔜 | 5% royalty mechanism on secondary sales | Planned |

---

## 💎 Revenue Model

- **Synthesis Fee** — Small per-mint fee covering AI compute costs (mainnet)
- **Community Treasury** — Portion of fees fund development & community rewards
- **Royalty Mechanism** — 5% of all secondary marketplace sales flow back to the platform
- **Urban Explorer Rewards** — Top contributors earn from the community pool

---

## 🌐 Compatibility

- **Wallet**: Any EIP-1193 compatible wallet (MetaMask recommended)
- **Network**: NERO Chain Testnet (Chain ID: `689`)
- **Browser**: All modern browsers (Chrome, Firefox, Safari, Edge)
- **Devices**: Fully responsive — desktop, tablet, and mobile

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with ⚡ on <strong>NERO Chain</strong> · Powered by <strong>Stability AI</strong> & <strong>Pinata IPFS</strong></sub>
</p>
