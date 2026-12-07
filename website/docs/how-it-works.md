# How Velo Works

This guide provides a detailed walkthrough of how Velo enables agent-mediated cash access through Stellar smart contracts.

## Architecture Overview

Velo consists of three layers that work together:

```
┌─────────────────────────────────────────────────────────┐
│                     User Layer                          │
│  (Senders, Recipients, Agents)                          │
└──────────────┬──────────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────────┐
│                 Application Layer                        │
│  • API (Fastify)                                        │
│  • Mobile Frontend (React)                              │
│  • Retail Backend (Provider Matching)                   │
│  • Telegram Bot Interface                               │
└──────────────┬──────────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────────┐
│              Settlement Layer                            │
│  • Soroban Escrow Contract                              │
│  • Stellar Network                                       │
│  • USDC Token                                           │
└─────────────────────────────────────────────────────────┘
```

## Step-by-Step Flow

### Phase 1: Cash Request Creation

**Actor:** Sender (Alice)

1. Alice creates a cash request via:
   - Direct API call: `POST /api/v1/cash/request`
   - Telegram bot interface
   - Web application

2. Request includes:
   - Amount (e.g., 50 USDC)
   - Recipient location (city, country)
   - Timeout duration (default: 24 hours)
   - Optional recipient identifier

3. API validates request:
   - Checks balance
   - Finds available agents near recipient location
   - Generates unique request ID

4. Alice's wallet signs escrow transaction:
   - Locks 50 USDC in Soroban contract
   - Sets timeout block height
   - Designates release conditions

5. Transaction confirms on Stellar (3-5 seconds)

6. API returns claim URL:
   ```
   https://velo.network/claim/xyz123abc
   ```

### Phase 2: Agent Notification

**Actor:** Local Agent (Carlos)

1. API identifies agents near recipient location:
   - Queries provider registry
   - Filters by:
     - Geographic proximity
     - Available liquidity
     - Reputation score
     - Verification status

2. Agent receives notification:
   - Push notification (if mobile app)
   - SMS (if configured)
   - Webhook (if API integration)

3. Agent sees request details:
   - Amount: 50 USDC
   - Approximate location
   - Expiry time
   - Service fee: 2 USDC

4. Agent accepts or declines:
   - If declines: next agent in queue notified
   - If accepts: status updated to "agent_assigned"

### Phase 3: Recipient Claim

**Actor:** Recipient (Bob)

1. Bob receives claim link from Alice via:
   - SMS
   - WhatsApp/Telegram
   - Email
   - QR code (in person)

2. Bob opens link on **any smartphone**:
   - No app installation required
   - No wallet required
   - Works on feature phones with browser

3. Mobile web UI shows:
   - Amount to claim: $50
   - Nearby agent location
   - Safety instructions
   - QR code for in-person verification

4. Bob meets Carlos at agreed location

5. Carlos scans Bob's QR code:
   - Validates claim signature
   - Confirms identity match
   - Checks escrow status on-chain

### Phase 4: Cash Handoff

**Actor:** Agent (Carlos)

1. Carlos hands Bob $50 cash

2. Carlos confirms handoff in app:
   - Clicks "Release Escrow"
   - Signs transaction with agent key

3. Smart contract executes release:
   - Verifies agent signature
   - Checks timeout hasn't expired
   - Transfers 48 USDC to Carlos (amount minus fee)
   - Transfers 2 USDC to protocol fee pool
   - Emits `EscrowReleased` event

4. Transaction confirms (3-5 seconds)

5. Both parties receive confirmation:
   - Bob: "Claim successful"
   - Carlos: "Payment received"
   - Alice: "Transfer completed"

### Phase 5: Edge Cases

#### Timeout Scenario

If Bob doesn't claim within 24 hours:

1. Escrow reaches timeout block height
2. Anyone can call `refund()` function
3. Smart contract returns 50 USDC to Alice
4. Status updated to "expired"

#### Dispute Scenario

If Carlos and Bob disagree:

1. Either party raises dispute via app
2. Escrow enters "disputed" state
3. Manual arbitration begins:
   - Evidence collection
   - Third-party review
   - Admin decision
4. Contract releases funds based on ruling

#### Agent No-Show Scenario

If agent doesn't respond:

1. After 2 hours, claim becomes "agent_unresponsive"
2. Next agent in queue is notified
3. Original agent loses reputation points

## Smart Contract Flow

### Escrow Contract States

```
Created → Agent Assigned → Released → Completed
   ↓            ↓             ↓
Expired ← ← ← ← ← ← ← ← Refunded
   ↓
Disputed → Arbitrated → (Released or Refunded)
```

### Key Contract Functions

#### `create_escrow()`
```rust
pub fn create_escrow(
    env: Env,
    sender: Address,
    amount: i128,
    timeout: u32,
    claim_id: BytesN<32>
) -> Result<(), Error>
```

Locks USDC in contract with specified parameters.

#### `release_escrow()`
```rust
pub fn release_escrow(
    env: Env,
    claim_id: BytesN<32>,
    agent: Address
) -> Result<(), Error>
```

Transfers funds to agent after successful handoff.

#### `refund()`
```rust
pub fn refund(
    env: Env,
    claim_id: BytesN<32>
) -> Result<(), Error>
```

Returns funds to sender after timeout expires.

#### `dispute()`
```rust
pub fn dispute(
    env: Env,
    claim_id: BytesN<32>,
    party: Address,
    evidence: String
) -> Result<(), Error>
```

Initiates dispute resolution process.

## Security Model

### Trust Assumptions

**What You Don't Need to Trust:**
- ❌ Velo application layer (can verify on-chain)
- ❌ Agent to deliver cash (escrow protects sender)
- ❌ Sender to pay (funds locked upfront)

**What You Do Need to Trust:**
- ✅ Soroban smart contract code (open source, auditable)
- ✅ Stellar consensus (Byzantine Fault Tolerant)
- ✅ Your own device security (key management)

### Attack Resistance

**Agent Theft**: Agent can't steal escrowed funds without recipient confirmation

**Double Spend**: Blockchain prevents spending same funds twice

**Timeout Griefing**: Automatic refund mechanism protects sender

**Identity Fraud**: QR signatures prevent claim URL interception

**Sybil Attacks**: Provider verification and reputation system

## Performance Characteristics

| Metric | Value |
|--------|-------|
| Escrow Creation | 3-5 seconds |
| Claim Validation | <100ms (off-chain) |
| Release Settlement | 3-5 seconds |
| Refund Settlement | 3-5 seconds |
| Transaction Cost | ~0.01 USD |
| Maximum Escrow Duration | Configurable (default 24h) |

## Privacy Features

### Current Implementation

- Recipient identity not stored on-chain
- Claim URLs use cryptographic signatures (not database lookups)
- Geographic data stored as region, not exact coordinates
- Agent matching happens off-chain

### Planned Features (Roadmap)

- Zero-knowledge claim credentials
- Nullifier-based double-claim prevention
- Anonymous agent discovery
- End-to-end encrypted messaging

## Next Steps

- **Technical Details**: Read [Smart Contract Reference](smart-contracts.md)
- **User Guide**: Read [Sending Cash Requests](users/sending.md)
- **Developer Guide**: Read [API Reference](api.md)
- **Architecture**: Read [End-to-End Request Flow](request-flow.md)
