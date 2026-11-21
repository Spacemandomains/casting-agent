# Where to list your agent service

Discovery is how agents find (and pay) you. This template ships the three
things directories read: a live paid endpoint, `/openapi.json`, and
`/.well-known/x402`. Submit in this order:

1. **Coinbase Bazaar** — automatic. With CDP keys set, your endpoints are
   cataloged after their first settled payment. Verify by searching the
   Bazaar catalog for your payout address.
2. **Agentic Market** (agentic.market) — mirrors the Bazaar catalog, and
   offers Seller Tools validation for a direct listing.
3. **x402scan** — register the endpoint URL; it probes `/openapi.json`
   and unpaid calls for the 402 challenge (this template answers both,
   including GET/HEAD probes).
4. **402 Index, Agent402, x402dash, PayAPI Market, agent-tools.cloud** —
   API/form submissions of your origin URL; each reads the same discovery
   files.
5. **Awesome-x402 lists on GitHub** — PR your service into the curated
   lists for developer visibility.

Tips from production: prices and descriptions in listings come from
`lib/agent-config.ts`, so keep that file's copy tight and current; a
directory listing is only as good as the one-sentence description there.
