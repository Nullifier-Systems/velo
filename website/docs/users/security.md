---
sidebar_position: 3
---

# Safety & Security

Velo is designed with security at its core. This guide explains how the system protects your funds and what you can do to stay safe.

## Security Model

### What the Smart Contract Guarantees

✅ **Funds Cannot Be Stolen**
- Escrowed USDC is locked in Soroban smart contract
- Only released when both parties confirm handoff
- No central party can access funds

✅ **Automatic Refunds**
- If recipient doesn't claim within timeout period
- Sender gets full refund automatically
- No manual intervention needed

✅ **Non-Custodial**
- Velo never holds your funds
- Smart contract enforces all rules
- Open source and auditable

### What You Must Protect

❌ **Your Wallet Private Keys** (Senders)
- Never share private keys with anyone
- Use hardware wallet for large amounts
- Enable 2FA on wallet provider

❌ **Claim Links** (Recipients)
- Keep claim URL private
- Don't screenshot and post publicly
- Only share with trusted agent at claim time

## For Senders

### Before Sending

**Verify Recipient Location**
- Double-check city and country
- Ensure agents are available there
- Use major cities for faster claims

**Set Reasonable Timeouts**
- Default 24 hours is usually fine
- For rural areas: 48-72 hours
- For urgent: minimum 2 hours

**Choose Amount Wisely**
- Start small for first transaction
- Test with $10-20 before larger amounts
- Maximum recommended: $500 per transaction

### During Transaction

**Transaction Signing**
- Verify contract address matches official Velo contract
- Check amount includes service fee
- Confirm on hardware wallet if available

**After Sending**
- Save claim URL securely
- Monitor status via web app or Telegram bot
- Recipient should claim within timeout

### If Something Goes Wrong

**Claim Not Completed**
- Automatic refund after timeout
- No action needed from you
- Funds return to your wallet

**Dispute Scenario**
- Raise dispute via web app
- Provide evidence (messages, screenshots)
- Admin reviews and decides
- Usually resolved within 48 hours

## For Recipients

### Protecting Your Claim

**Keep Link Private**
- Don't share publicly on social media
- Don't forward to multiple people
- One person claiming = gone forever

**Verify Agent Identity**
- Check for "Verified" badge in app
- Ask for business name/location
- Look for reviews/reputation score

### Meeting Safely

**Public Locations**
- Coffee shops, shopping malls
- Busy streets during daytime
- Never isolated areas

**Bring Support**
- Bring a friend if claiming large amount
- Let someone know where you're going
- Have agent contact info saved

**During Handoff**
- Count cash before confirming in app
- Verify no counterfeit bills
- Get receipt if possible

### Red Flags

🚨 **Warning Signs:**
- Agent asks for cash from you (all fees paid by sender!)
- Agent wants to meet in isolated area
- Agent pressures you to confirm before giving cash
- Agent's location doesn't match app
- Agent can't show Velo app on their device

**If you see red flags:** Walk away and report via GitHub issues

## For Agents

### Protecting Your Business

**Verification**
- Complete official verification process
- Maintain good reputation score
- Respond to claims promptly

**Managing Risk**
- Start with small claim amounts
- Build reputation before large transactions
- Keep adequate cash liquidity

### Fraud Prevention

**Verify Claims**
- Scan QR code with official Velo app
- Check on-chain escrow status
- Confirm amount matches

**Don't Release Escrow Until**
- You've handed cash to recipient
- Recipient confirms in person
- You've verified claim authenticity

**If Suspicious**
- Don't complete handoff
- Report to Velo support
- Let escrow timeout (refunds sender)

## Technical Security

### Smart Contract Audit

**Current Status:** Testnet deployment, mainnet pending professional audit

**What's Audited:**
- Escrow logic
- Timeout mechanisms
- Refund flows
- Access controls

**What's Not (Yet):**
- Mainnet contracts (audit in progress)
- Zero-knowledge components (future)

### Infrastructure Security

**API Layer:**
- Rate limiting per API key
- SQL injection prevention
- XSS protection
- HTTPS only

**Database:**
- Encrypted at rest
- Access controls
- Regular backups
- Minimal PII storage

**WebSocket Chat:**
- End-to-end encryption (optional)
- Capability-based authentication
- Message expiry
- Redis Pub/Sub isolation

## Privacy Considerations

### What's Public On-Chain

✅ **Visible:**
- Escrow creation transaction
- Amount (in stroops)
- Timeout block height
- Release/refund transactions

❌ **NOT Visible:**
- Recipient real name or identity
- Exact location (only region)
- Phone numbers or contact info
- Chat messages between parties

### What's Stored Off-Chain

**API Database:**
- Geographic region (not exact address)
- Claim status
- Agent assignments
- Dispute evidence (if any)

**Not Stored:**
- Private keys
- Wallet seed phrases
- Claim link plaintext after generation
- Unencrypted personal identifiers

### Future Privacy Features

**Planned (v0.3.0):**
- Zero-knowledge claim credentials
- Anonymous agent discovery
- Nullifier-based claim prevention
- Encrypted memo fields

## Reporting Security Issues

**Found a vulnerability?**

✅ **DO:**
- Report privately via [GitHub Security](https://github.com/Nullifier-Systems/velo/security)
- Provide reproduction steps
- Wait for response before public disclosure

❌ **DON'T:**
- Open public GitHub issues for security bugs
- Exploit vulnerabilities
- Share details publicly before fix

**Bug Bounty:** Coming with mainnet launch

## Best Practices Summary

### For Everyone

1. **Never share private keys or seed phrases**
2. **Use strong, unique passwords**
3. **Enable 2FA on all accounts**
4. **Verify all addresses and amounts**
5. **Meet in public places**
6. **Report suspicious activity**
7. **Start small, test first**
8. **Keep software updated**

## Learn More

- [How It Works](../how-it-works.md) — Technical security model
- [Smart Contracts](../smart-contracts.md) — Contract security features
- [Contributing](../contributing.md) — Report issues
- [Security Policy](../security.md) — Responsible disclosure
