# Casting Agent

The AI casting agent for independent filmmakers, independent production
companies, and anyone casting a film project.

Instead of posting a flyer in a Facebook casting group and waiting for
emails, hand the role to the agent. It digs Instagram, TikTok, Facebook,
and X, ranks candidates by likelihood to say yes, and serves numbered
batches of 5. The filmmaker picks numbers; picks get pitched; replies get
worked until the role is cast plus one backup.

## Price

**$2.00 per batch of 5 candidates.** Not pennies per call.

## Endpoint

`POST /api/casting-batch` (x402, USDC on Base, no API key)

Input:

```json
{
  "city": "Houston",
  "role": "Lead actor",
  "character_description": "African American man, 5'10\", beard, 30s, commanding presence",
  "date": "2027-03-15",
  "paid_or_trade": "paid",
  "production": "Independent feature, shooting in Houston"
}
```

`character_description` carries the call-sheet specifics. Returns the
platform-by-platform dig plan, yes-likelihood ranking criteria, batch-of-5
format, pitch template (sell what the filmmaker built / how it helps the
talent / what they'd be part of), and reply-handling rules.

Discovery: `/.well-known/x402`, `/openapi.json`, `/llms.txt`.

## Done-for-you layer

DM outreach and reply handling run through the filmmaker's own accounts
with their approval — never an automated blast. $499 setup + first month,
then $199/month, no auto-charge.

## Proof

First live run Dec 19, 2026 (Houston): 24 candidates, 4 batches, ~1 hour,
6 pitches sent same morning for a trade casting call.

Built by duplicating `Spacemandomains/x402-agent-template`.

## How a filmmaker gets a batch

1. Pay $2.00 for a batch of 5.
2. Submit the character brief: call-sheet specifics, city, date, paid/trade.
3. The Casting Agent operation digs Instagram/TikTok/Facebook/X and ranks
   by likelihood to say yes.
4. Numbered batch of 5 delivered to the filmmaker — same day on a complete
   brief. V1 fulfillment is operated, not instant self-serve search.
5. Filmmaker picks numbers. Pitching/DMs/reply-working is the done-for-you
   layer ($499 setup + first month, then $199/month, no auto-charge).
6. AI agents order through the x402 endpoint at the same $2.00/batch.
