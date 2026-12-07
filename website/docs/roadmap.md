# Velo Roadmap

This roadmap outlines planned features and improvements for Velo. All dates are estimates and subject to change based on community feedback and security considerations.

---

## ✅ Completed (v0.1.0 — December 2026)

### Smart Contracts
- [x] Soroban escrow contract with timeout mechanism
- [x] Atomic swap primitives
- [x] HTLC core abstractions
- [x] Testnet deployment

### Application Layer
- [x] Fastify API with PostgreSQL backend
- [x] Provider registration and manual verification
- [x] Geographic agent matching
- [x] x402-style payment gating
- [x] Distributed WebSocket chat with Redis
- [x] Mobile frontend (React/Vite)
- [x] Retail backend for claim flows

### Developer Experience
- [x] OpenAPI specification
- [x] Telegram bot integration example
- [x] TurboRepo monorepo structure
- [x] CI/CD workflows (GitHub Actions)
- [x] Multi-language support (English/Spanish)
- [x] Comprehensive documentation

---

## 🚧 In Progress (v0.2.0 — Q1 2027)

### Performance & Scaling
- [ ] Load testing at 1000 concurrent requests
- [ ] API response time optimization (target: <100ms p95)
- [ ] Database query optimization
- [ ] Redis caching layer for provider discovery
- [ ] Rate limiting per API key

### Enhanced Dispute Resolution
- [ ] Evidence upload system (images, documents)
- [ ] Multi-party arbitration
- [ ] Reputation-weighted voting for disputes
- [ ] Automated resolution for common cases
- [ ] Appeal mechanism

### Mobile Experience
- [ ] Progressive Web App (PWA) support
- [ ] Offline claim generation
- [ ] Push notification system
- [ ] In-app camera for QR scanning
- [ ] Biometric authentication option

### Developer Tools
- [ ] TypeScript SDK for contract interaction
- [ ] React hooks for Velo integration
- [ ] WebSocket SDK for real-time updates
- [ ] Postman collection for API testing
- [ ] Integration test suite

---

## 🔮 Planned (v0.3.0 — Q2 2027)

### Zero-Knowledge Privacy
- [ ] ZK claim credentials (recipient anonymity)
- [ ] Nullifier-based double-claim prevention
- [ ] Private agent discovery
- [ ] Encrypted memo fields
- [ ] Anonymous reputation system

### Agent Network Improvements
- [ ] Automated provider verification (ID document parsing)
- [ ] Dynamic fee calculation based on:
  - Geographic liquidity
  - Agent reputation
  - Transaction volume
- [ ] Agent staking mechanism (security deposits)
- [ ] Insurance pool for failed claims
- [ ] Multi-agent handoff (if primary unavailable)

### Cross-Border Features
- [ ] Multi-currency support (EUR, GBP, INR, etc.)
- [ ] FX rate oracle integration
- [ ] Compliance reporting for regulated markets
- [ ] KYC/AML integration (optional for agents)
- [ ] Localization for 10+ languages

### Payment Innovations
- [ ] Recurring cash requests (subscriptions)
- [ ] Batch payment API (payroll use case)
- [ ] Split payments (multiple recipients)
- [ ] Conditional releases (milestone-based)
- [ ] Payment streaming (continuous flow)

---

## 🌟 Future Vision (v1.0 — Q4 2027)

### Mainnet Launch
- [ ] Comprehensive security audit by reputable firm
- [ ] Bug bounty program
- [ ] Mainnet contract deployment
- [ ] Production-grade infrastructure
- [ ] 24/7 monitoring and support

### Ecosystem Growth
- [ ] Partnership with remittance corridors (US→MX, UK→IN, etc.)
- [ ] Integration with NGOs for aid distribution
- [ ] Gig economy platform partnerships
- [ ] Mobile money operator integrations
- [ ] Financial inclusion impact metrics

### Advanced Features
- [ ] AI-powered fraud detection
- [ ] Predictive liquidity placement (agent recommendations)
- [ ] Social recovery for lost claim links
- [ ] Multi-sig escrow options
- [ ] DAO governance for protocol parameters

### Developer Ecosystem
- [ ] Velo SDK for 5+ programming languages
- [ ] Plugin architecture for custom workflows
- [ ] Marketplace for third-party integrations
- [ ] Grant program for ecosystem projects
- [ ] Hackathon sponsorships

---

## 🎯 Success Metrics

We measure Velo's success by:

| Metric | v0.1.0 | v0.3.0 Target | v1.0 Target |
|--------|--------|---------------|-------------|
| **Active Agents** | 50 (testnet) | 500 | 10,000 |
| **Monthly Claims** | 1,000 (testnet) | 50,000 | 1,000,000 |
| **Countries Served** | 5 | 20 | 50+ |
| **Total Value Transferred** | $50K | $5M | $100M+ |
| **Average Claim Time** | 2 hours | 30 min | 10 min |
| **Platform Uptime** | 99% | 99.9% | 99.99% |

---

## Community Input

This roadmap is shaped by community feedback. Want to influence priorities?

- **Vote on features**: Comment on [GitHub Discussions](https://github.com/Nullifier-Systems/velo/discussions)
- **Request features**: Open an [issue with feature-request label](https://github.com/Nullifier-Systems/velo/issues/new?labels=feature-request)
- **Contribute**: See [Contributing Guide](../CONTRIBUTING.md)
- **Partner with us**: Contact maintainers via GitHub

---

## Recent Updates

**December 7, 2026**: Initial roadmap published with v0.1.0 release

---

## Related Documents

- [Architecture Overview](architecture.md)
- [System Scaling Plan](scaling-plan.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [How It Works](how-it-works.md)
