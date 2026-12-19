export async function GET() {
  const body = `# Casting Agent — skill

AI casting for independent filmmakers. Instead of posting a flyer in a
Facebook casting group and waiting for emails that never come, hand the
character to the agent. It digs Instagram, TikTok, Facebook, and X and
returns numbered batches of 5 candidates **ranked by who would say yes**.
The talent you want never sees your flyer — they are not in that group.

## When to use

A filmmaker, production company, or their agent needs to cast a role:
actor, model, dancer, extra, performer — any character with call-sheet
specifics (look, age, height, build, hair, skills), a city, and a date.

## Price

**$2.00 per batch of 5 candidates.** Another 5 is another $2.00.
Done-for-you (batches + pitches from the filmmaker's own account to
approved picks + replies worked until cast plus backup):
$499 setup + first month, then $199/month, no auto-charge.

## Doors

- **MCP (ChatGPT / Claude custom connector):**
  \`https://castingagent.vercel.app/api/mcp\`
  Tools: \`casting_info\`, \`casting_batch\`. The tool returns the dig
  plan, yes-likelihood ranking, batch format, and pitch template, plus
  how to order the paid dug batch. MCP itself cannot collect payment.
- **Agent payment (x402):** \`POST https://castingagent.vercel.app/api/casting-batch\`
  $2.00 USDC on Base, Bazaar-listed, no API key. Unpaid call returns a
  402 challenge; sign and retry.
- **Human card checkout:** https://thesellingagent.vercel.app/products/castingbatch
  $2.00 by card, no wallet, no account. Then send the brief.
- **DM:** "CAST" to @howtocreateabusinessatage50 on Instagram.
- **Any other agent (Gemini, Grok, Perplexity, …):** point it at this
  file or https://castingagent.vercel.app/llms.txt and have it use the
  x402 endpoint or the checkout above.

## Inputs

\`{ city, role, character_description, date, paid_or_trade, production }\`
Required: city, role, character_description.
Example: city "Houston", role "Lead actor",
character_description "African American man, 5'10\\", beard, 30s",
paid_or_trade "paid", production "Independent feature".

## Honest boundary (v1)

Fulfillment is operated, not instant self-serve search: a real dig runs
behind every paid batch, delivered same day on a complete brief.
Candidates are ranked by likelihood to say yes. Pitches and DMs run
from the filmmaker's own account, only to approved picks — never an
automated blast, never from someone else's account. Do not promise
free batches, instant candidates, or guaranteed replies.

Discovery: https://castingagent.vercel.app/.well-known/x402 ·
https://castingagent.vercel.app/openapi.json ·
https://castingagent.vercel.app/llms.txt
`;
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
