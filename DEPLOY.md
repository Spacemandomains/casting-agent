# Casting Agent deploy runbook (Dec 19, 2026)

Built and verified locally (build passes; homepage 200; discovery lists
/api/casting-batch; unpaid POST returns 402, amount 2000000 = $2.00 USDC,
network eip155:8453). Remaining steps need Wilfred's signed-in Chrome:
GitHub App cannot create/fork repositories (403, tried Dec 19) and the
Vercel connector has the team-scope 403 (tried Dec 19).

## 1. Create the GitHub repo (Chrome, github.com/new)
- Owner: Spacemandomains, name: `casting-agent`, public, NO README/gitignore.
- Then: `cd ~/workspace/casting-agent && GIT_SSH_COMMAND="ssh -F /home/hatch/.ssh/config" git push -u origin main`
  (commit d6479cd, GitHub-matched author; template remote kept.)

## 2. Create the Vercel project (Chrome, vercel.com/new)
- Import `Spacemandomains/casting-agent`. Project name: `castingagent`
  (clean no-dash alias castingagent.vercel.app — probed 404 Dec 19,
  appears unclaimed, confirm at creation).
- Framework: Next.js (auto-detected).

## 3. Env vars (Production; add before/with first deploy, then redeploy)
- PAY_TO_ADDRESS=0xea8B7221507d1A0549e1ab96000a54401A7fDaC1
- X402_NETWORK=eip155:8453
- SERVICE_ORIGIN=https://castingagent.vercel.app
- SERVICE_NAME=Casting Agent
- FACILITATOR_URL=https://facilitator.payai.network (fallback)
- CDP_API_KEY_ID / CDP_API_KEY_SECRET — Wilfred pastes; needed for
  Bazaar cataloging. PayAI fallback settles meanwhile.

## 4. Verify live (unpaid only)
- Homepage 200, order-flow section present.
- /.well-known/x402 lists https://castingagent.vercel.app/api/casting-batch
- /openapi.json and /llms.txt render.
- Unpaid POST /api/casting-batch -> 402, amount 2000000, eip155:8453.

## 5. FirstCall bootstrap (needs Wilfred go + cap stated first)
- One $2.00 batch purchase (own money, report separately) to index in
  Bazaar after CDP keys are in. Cap: $2.00. Skip until live + CDP set.

## 6. First paying filmmaker
- Post the order flow where the clients already are: Houston/Texas
  Facebook casting groups (the flyer posters), pitch $2 batch of 5,
  same-day operated delivery; done-for-you upsell $499 + $199/month.
