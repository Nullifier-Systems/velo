# Sending Cash Requests

This guide explains how to send cash to someone using Velo.

## Who Should Read This

- People sending remittances to family
- Employers paying workers
- Anyone who needs to send cash to someone without a crypto wallet

## Prerequisites

**You Need:**
- A Stellar wallet (e.g., Freighter, Lobstr, Albedo)
- USDC on Stellar network
- Internet connection

**Recipient Needs:**
- **Nothing!** Just any smartphone to receive a link

## Methods

### Method 1: Via Telegram Bot (Easiest)

1. Open Telegram and search for `@VeloNetworkBot`
2. Start conversation: `/start`
3. Send command: `/send 50` (amount in USDC)
4. Enter recipient location: `Mexico City, Mexico`
5. Confirm escrow transaction in your wallet
6. Receive claim link: `https://velo.network/claim/xyz123`
7. Share link with recipient via SMS, WhatsApp, or any messaging app

**Advantages:**
- Fastest method
- No technical knowledge needed
- Works from any device

### Method 2: Via Web App

1. Visit `https://app.velo.network` (testnet: `https://testnet.velo.network`)
2. Connect your Stellar wallet
3. Click "Send Cash"
4. Enter:
   - Amount: `50 USDC`
   - Recipient location: `Mexico City, Mexico`
   - Timeout: `24 hours` (optional)
5. Review summary:
   - Amount to recipient: 50 USDC
   - Service fee: 2 USDC
   - Total cost: 52 USDC
6. Click "Create Request"
7. Sign transaction in wallet
8. Copy claim link and send to recipient

### Method 3: Via API (For Developers)

```bash
curl -X POST https://api.velo.network/v1/cash/request \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "amount": 5000000, 
    "currency": "USDC",
    "location": {
      "city": "Mexico City",
      "country": "MX"
    },
    "timeout_hours": 24
  }'
```

Response:
```json
{
  "claim_id": "xyz123abc",
  "claim_url": "https://velo.network/claim/xyz123abc",
  "escrow_address": "CBJQHR...",
  "expires_at": "2026-12-08T17:32:00Z",
  "amount": 5000000,
  "fee": 200000,
  "total": 5200000
}
```

## Understanding Fees

Velo charges a **4% service fee** (capped at $5) to cover:
- Agent commission (liquidity provider reward)
- Network transaction costs
- Platform maintenance

| Transfer Amount | Service Fee | Recipient Gets |
|----------------|-------------|----------------|
| $10 | $0.40 | $10.00 |
| $50 | $2.00 | $50.00 |
| $100 | $4.00 | $100.00 |
| $200+ | $5.00 (max) | Full amount minus $5 |

## What Happens Next?

### Immediate (0-10 seconds)
- Your USDC is locked in Soroban escrow
- Claim URL is generated
- Nearby agents are notified

### Within 1 hour
- Local agent accepts the request
- Recipient can claim anytime before timeout

### After Recipient Claims
- Agent hands cash to recipient in person
- Escrow automatically releases to agent
- You receive confirmation notification

### If Recipient Doesn't Claim (Timeout)
- After 24 hours (or your specified timeout)
- Escrow automatically refunds to your wallet
- No funds lost

## Safety Tips

✅ **Do:**
- Verify recipient location carefully
- Use reasonable timeout periods (24-48 hours)
- Save claim URL in multiple places
- Check transaction status via app

❌ **Don't:**
- Share your wallet private keys
- Send to unverified locations
- Use extremely short timeouts (< 2 hours)
- Assume instant cash availability in rural areas

## Tracking Your Request

### Via Web App
1. Go to `https://app.velo.network/track`
2. Enter claim ID: `xyz123abc`
3. See real-time status:
   - ⏳ **Pending**: Waiting for agent
   - 👤 **Agent Assigned**: Agent accepted
   - ✅ **Claimed**: Recipient got cash
   - 🔄 **Refunded**: Timeout expired
   - ⚠️ **Disputed**: Issue raised

### Via Telegram Bot
Send: `/status xyz123abc`

### Via API
```bash
curl https://api.velo.network/v1/cash/request/xyz123abc
```

## Troubleshooting

### "No agents available in that location"

**Solution:** 
- Try a nearby major city
- Increase timeout to give agents more time
- Check if location is spelled correctly

### "Transaction failed"

**Possible causes:**
- Insufficient USDC balance (need amount + fee)
- Wallet not connected to Stellar network
- Network congestion (rare)

**Solution:**
- Check wallet balance
- Reconnect wallet
- Try again in a few minutes

### "Request expired before claim"

**What happened:** Recipient didn't claim within timeout period

**Next steps:**
- Escrow automatically refunded to your wallet
- Create new request with longer timeout
- Contact recipient to ensure they have claim link

## Advanced Options

### Custom Timeout
```json
{
  "timeout_hours": 48
}
```

### Preferred Agent
```json
{
  "preferred_agent": "GXXX...XXX"
}
```

### Private Memo
```json
{
  "memo": "Birthday gift for mom"
}
```

## Need Help?

- **Status Check**: Track your request via app or Telegram
- **Support**: Open issue on [GitHub](https://github.com/Nullifier-Systems/velo/issues)
- **FAQ**: See [common questions](../faq.md)

## Next Steps

- **For Recipients**: Share [Claiming Cash Guide](claiming.md)
- **Security**: Read [Safety & Security](security.md)
- **Learn More**: [How It Works](../how-it-works.md)
