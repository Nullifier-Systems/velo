# What is Velo?

Velo is a **cash liquidity network** built on Stellar that bridges the gap between cryptocurrency settlement and real-world cash access.

## The Problem

Globally, **1.4 billion people** lack access to basic financial services. Most blockchain payment systems make assumptions that exclude these users:

- Both parties must have cryptocurrency wallets
- Both parties must understand blockchain concepts
- Both parties must be online simultaneously
- Both parties must be comfortable with on-chain transactions

These assumptions break down in real-world scenarios like:
- **Remittances**: Family sending money home to relatives without bank accounts
- **Gig Economy Payments**: Workers who need immediate cash access
- **Aid Distribution**: Relief funds reaching beneficiaries in areas with limited banking
- **Everyday Commerce**: Local transactions in emerging markets

## The Solution

Velo makes crypto-to-cash flows practical through **agent-mediated escrow**:

### How It Works (Simple Version)

1. **Alice** (sender) wants to send $50 to **Bob** (recipient) who has no wallet
2. Alice locks 50 USDC in a Soroban smart contract escrow
3. **Carlos** (local agent) near Bob receives a notification
4. Bob meets Carlos in person and scans a QR code with any smartphone
5. Carlos hands Bob $50 cash
6. The smart contract releases the escrowed USDC to Carlos
7. If something goes wrong, the escrow auto-refunds to Alice after a timeout

### Core Principles

**Non-Custodial**: No central party holds funds — only the smart contract  
**Time-Limited**: Escrows expire automatically, no funds stuck forever  
**Privacy-First**: Recipients don't need accounts, identities, or blockchain knowledge  
**Agent Network**: Local liquidity providers make cash access practical everywhere

## Why Stellar?

Velo is built on Stellar specifically because:

- **3-5 Second Settlement**: Cash handoffs can't wait for slow blockchains
- **Sub-Cent Costs**: $5-50 transactions must be economical
- **Native USDC**: Stablecoin settlement without bridge risk
- **Soroban Smart Contracts**: Enables conditional escrow logic
- **Global Access**: No KYC requirements at protocol level

This isn't "blockchain for the sake of blockchain" — Stellar is the **only network** that makes agent-mediated cash flows economically viable.

## Who is Velo For?

### Senders
- People sending remittances home
- Employers paying gig workers
- NGOs distributing aid
- Businesses making B2B payments

### Recipients (No Wallet Needed)
- Unbanked or underbanked individuals
- People uncomfortable with cryptocurrency
- Anyone who prefers cash
- Regions with limited banking infrastructure

### Agents (Liquidity Providers)
- Local shop owners with cash on hand
- Mobile money agents (like M-Pesa)
- Financial inclusion advocates
- Anyone wanting to earn fees providing liquidity

## What Makes Velo Different?

Velo is **not another escrow platform for freelancers**. Existing blockchain escrow projects assume both parties:
- Have wallets installed
- Understand how to use them
- Are comfortable with on-chain transactions

Velo is designed for the **1.4 billion people** who don't meet those assumptions.

### Comparison with Alternatives

| Feature | Traditional Escrow | Velo |
|---------|-------------------|------|
| Recipient needs wallet? | ✅ Yes | ❌ No |
| Recipient needs blockchain knowledge? | ✅ Yes | ❌ No |
| Instant cash access? | ❌ No | ✅ Yes |
| Works offline? | ❌ No | ✅ Yes (via agents) |
| Privacy-preserving? | ⚠️ Limited | ✅ Yes |
| Non-custodial? | ⚠️ Depends | ✅ Always |

## Real-World Use Cases

### Cross-Border Remittances
Maria in the US sends $200 to her mother in rural Mexico. Her mother has no bank account or smartphone wallet, but there's a local agent (a small shop owner) 2 blocks away. Maria locks USDC in Velo, her mother walks to the shop, scans a QR code, and receives cash instantly.

### Emergency Aid Distribution
An NGO needs to distribute relief funds to 10,000 families after a natural disaster. Rather than setting up temporary banks or distributing physical cards, they use Velo. Recipients receive SMS links, meet local agents, and claim cash immediately.

### Gig Economy Payments
A delivery driver finishes a shift and needs cash immediately (not in 3-5 business days). The platform locks payment in Velo escrow, the driver walks to the nearest agent, and receives cash in minutes.

### Privacy-Sensitive Transactions
A journalist needs to pay a source in a region with financial surveillance. Using Velo, the transaction settles on-chain but the recipient's identity remains private — they claim cash anonymously from a local agent.

## Technical Innovation

Velo introduces several innovations to the Stellar ecosystem:

1. **x402 Payment Gating**: HTTP 402 (Payment Required) pattern implemented with Soroban escrow
2. **QR-Based Claims**: Zero-knowledge claim flows that don't require wallet installation
3. **Agent Matching**: Geographic discovery and reputation system for liquidity providers
4. **Privacy Architecture**: Zero-knowledge credential support (planned) for anonymous claims

## Get Started

- **For Senders**: Read [Sending Cash Requests](users/sending.md)
- **For Recipients**: Read [Claiming Cash](users/claiming.md)
- **For Agents**: Read [Becoming an Agent](agents/getting-started.md)
- **For Developers**: Read [Development Setup](development.md)

## Learn More

- [How It Works (Detailed)](how-it-works.md)
- [System Architecture](architecture.md)
- [Smart Contract Mechanics](smart-contracts.md)
- [End-to-End Request Flow](request-flow.md)
