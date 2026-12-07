<div align="center">

# 🌊 Velo

**Anonymous cash liquidity on Stellar**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![CI](https://github.com/Nullifier-Systems/velo/actions/workflows/node-ci.yml/badge.svg)](https://github.com/Nullifier-Systems/velo/actions/workflows/node-ci.yml)
[![Contracts](https://github.com/Nullifier-Systems/velo/actions/workflows/contracts-ci.yml/badge.svg)](https://github.com/Nullifier-Systems/velo/actions/workflows/contracts-ci.yml)
[![Soroban](https://img.shields.io/badge/Soroban-Protocol%2030-blueviolet)](https://stellar.org/soroban)
[![Testnet](https://img.shields.io/badge/Testnet-Live-green)](https://github.com/Nullifier-Systems/velo/releases/latest)

*Bridge the gap between Stellar settlement and real-world cash access*

[Live Demo](https://github.com/Nullifier-Systems/velo/releases) • [Documentation](docs/) • [Contributing](CONTRIBUTING.md) • [Community](#community)

</div>

---

## What is Velo?

Velo is a **cash liquidity network** that connects people who need cash with local agents who can provide it — settled instantly on Stellar. No wallet required for recipients. No trust required between strangers.

### The Problem

**1.4 billion people** globally lack access to basic financial services. Existing crypto payment systems assume:
- Both parties have wallets and understand blockchain
- Both parties are online at the same time
- Both parties are comfortable with on-chain transactions

This breaks down for remittances, gig economy payments, aid distribution, and everyday cash commerce in emerging markets.

### The Solution

Velo makes crypto-to-cash flows practical through **agent-mediated escrow**:

1. **Sender** locks USDC in Soroban escrow contract
2. **Local agent** receives notification and claim link
3. **Recipient** claims cash in person using QR code (no wallet needed)
4. **Settlement** happens on Stellar when conditions are met

The escrow is non-custodial, time-limited, and enforced by smart contracts — not by trusting intermediaries.

## Why Stellar?

Velo is built on Stellar because the problem demands it:

- **3-5 second settlement** — Cash handoffs can't wait for 10-minute block confirmations
- **Sub-cent transaction costs** — Micropayments must be economical for $5-50 transactions
- **Native USDC** — Stablecoin settlement without bridge risk
- **Soroban smart contracts** — Conditional escrow logic impossible with traditional payment rails
- **Global accessibility** — No KYC barrier at protocol level, crucial for financial inclusion

This isn't "blockchain because blockchain" — Stellar is the only network that makes agent-mediated cash flows economically viable.

---

## How It Works

```mermaid
flowchart LR
  Sender[Sender] -->|1. Lock USDC| Escrow[Soroban Escrow]
  Escrow -->|2. Notify| Agent[Local Agent]
  Agent -->|3. Provide Cash| Recipient[Recipient]
  Recipient -->|4. Scan QR| Mobile[Mobile App]
  Mobile -->|5. Release Escrow| Escrow
  Escrow -->|6. Pay Agent| Agent
```

### For Senders
1. Create cash request via API or Telegram bot
2. Funds lock in Soroban escrow contract
3. Receive claim link to share with recipient

### For Recipients (No Wallet Needed)
1. Receive claim link (SMS, QR, messaging app)
2. Meet local agent in person
3. Scan QR code to prove identity
4. Receive cash instantly

### For Agents (Liquidity Providers)
1. Register and verify identity
2. Deposit liquidity in supported locations
3. Receive claim notifications
4. Hand off cash and release escrow on confirmation

---

## Key Features

✅ **Escrow-Based Settlement** — Non-custodial, time-limited, smart contract enforced  
✅ **QR Claim Flows** — Recipients need zero blockchain knowledge  
✅ **Agent Discovery** — Geographic matching with reputation system  
✅ **x402 Payment Gating** — Programmatic API access via escrow  
✅ **Multi-Language** — English and Spanish localization  
✅ **Privacy-First Architecture** — ZK credential support (planned)

## Technology Stack

| Layer | Technology |
|-------|------------|
| **Smart Contracts** | Rust, Soroban SDK v30, Protocol 30 |
| **API Layer** | TypeScript, Fastify, PostgreSQL, Redis |
| **Mobile Frontend** | React, Vite, TypeScript |
| **Settlement** | Stellar network, USDC |
| **Localization** | i18next (English, Spanish) |
| **Infrastructure** | TurboRepo monorepo, GitHub Actions CI/CD |

---

## Quick Start

### Prerequisites
- Node.js 20+
- Rust toolchain with `wasm32-unknown-unknown` target
- Stellar CLI or Soroban CLI
- Funded Stellar testnet account

### Installation

```bash
# Clone the repository
git clone https://github.com/Nullifier-Systems/velo.git
cd velo

# Install dependencies
npm install

# Copy environment files
cp apps/api/.env.example apps/api/.env
cp mobile/backend/.env.example mobile/backend/.env

# Run everything (API + frontend + backend)
npm run dev
```

### Try It Out

**Run the Telegram Bot Example:**
```bash
node examples/telegram_bot.js
```

**Run Tests:**
```bash
npm run test
cd contracts && cargo test --workspace
```

**Deploy Contracts (Testnet):**
See [docs/development.md](docs/development.md) for full deployment guide.

---

## Deployed Contracts

### Testnet
- **Escrow Contract:** `CBJQHRGVAHLN5ZEIAIEBMR63Y2HVHUDZPRE6ZFULBS7LE756AT5ZIAGG`

### Mainnet
- **Status:** Pending security audit

Contract addresses are maintained in [packages/shared/src/index.ts](packages/shared/src/index.ts).

---

## Repository Structure

```
velo/
├── apps/
│   └── api/              # Fastify API gateway (payment orchestration, provider matching)
├── mobile/
│   ├── frontend/         # React/Vite consumer app (QR claim flows)
│   └── backend/          # Retail matching service
├── contracts/
│   ├── escrow/           # Soroban escrow contract
│   ├── atomic-swap/      # Atomic swap primitives
│   └── htlc-core/        # Shared HTLC abstractions
├── packages/
│   └── shared/           # Contract metadata, types, constants
├── docs/                 # Architecture and integration guides
└── examples/             # Telegram bot, API integration examples
```

---

## Documentation

**📚 [Full Documentation Site →](website/)** (Docusaurus-powered)

**Quick Links:**
- **[What is Velo?](docs/introduction.md)** — Problem, solution, and ecosystem fit
- **[How It Works](docs/how-it-works.md)** — Step-by-step flow with diagrams
- **[For Users](docs/users/sending.md)** — Send cash requests
- **[For Agents](docs/agents/getting-started.md)** — Become a liquidity provider
- **[For Developers](docs/development.md)** — Local setup and integration
- **[Architecture](docs/architecture.md)** — System design and trust model
- **[Smart Contracts](docs/smart-contracts.md)** — Contract specifications
- **[API Reference](docs/api.md)** — REST endpoints
- **[Telegram Bot Example](examples/telegram_bot.js)** — Agent integration

---

## For Developers

### Agent Integration
Velo is designed for **direct consumption by AI agents, bots, and automated systems**. The [Telegram bot example](examples/telegram_bot.js) demonstrates:
1. Query available cash providers: `GET /api/v1/cash/agents`
2. Create escrow request: `POST /api/v1/cash/request`
3. Present claim URL to end user

### API-First Design
Every flow is exposed via REST API with OpenAPI documentation (see [openapi.json](apps/api/openapi.json)).

### x402 Payment Gating
Payment-backed API access pattern — services can require escrow deposit before granting access.

---

## Maintainers

| Name | Role | Contact |
|------|------|---------|
| **Nullifier Systems** | Core Team | [GitHub](https://github.com/Nullifier-Systems) |

**Need help?** Open an issue or join our community channels.

---

## Community

- **GitHub Discussions:** [Start a discussion](https://github.com/Nullifier-Systems/velo/discussions)
- **Issues:** [Report bugs or request features](https://github.com/Nullifier-Systems/velo/issues)
- **Contributing:** [Read our contributing guide](CONTRIBUTING.md)

We welcome contributions from developers, designers, and financial inclusion advocates.

---

## Roadmap

### ✅ Current (v0.1.0)
- Escrow contract with timeout/refund
- Agent provider registry
- Mobile claim flows
- x402 payment gating
- Multi-language support

### 🚧 In Progress
- Load testing and performance optimization
- Enhanced dispute resolution
- Geographic provider matching improvements

### 🔮 Planned
- Zero-knowledge credential verification
- Mainnet deployment (post-audit)
- Cross-border remittance partnerships
- Mobile-first agent onboarding

See [GitHub Issues](https://github.com/Nullifier-Systems/velo/issues) for detailed roadmap and contribution opportunities.

---

## Security

🔒 **Security is critical.** Please review [SECURITY.md](SECURITY.md) before reporting vulnerabilities.

**Do not open public issues for security findings.** Use GitHub's private security reporting.

---

## Contributing

We welcome contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting PRs.

### How to Contribute
1. Fork the repository
2. Create a feature branch (`feat/your-feature`)
3. Make changes with clear commits
4. Run tests: `npm run test && npm run localization:check`
5. Open a pull request

### Good First Issues
Look for issues labeled `good-first-issue` or `help-wanted` to get started.

---

## Contributors

<a href="https://github.com/Nullifier-Systems/velo/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Nullifier-Systems/velo" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).

---

## License

This project is licensed under the **Apache License 2.0**. See [LICENSE](LICENSE) for details.

---

## Acknowledgements

Velo builds on the work of:
- **Stellar Development Foundation** — Blockchain infrastructure
- **Soroban** — Smart contract platform
- **Fastify** — High-performance Node.js framework
- **React** — UI framework
- **Rust Community** — Smart contract tooling

Special thanks to the Stellar developer community and the Drips Wave program for supporting open-source development.

---

<div align="center">

**[⬆ back to top](#-velo)**

Built with ❤️ by [Nullifier Systems](https://github.com/Nullifier-Systems)

</div>
