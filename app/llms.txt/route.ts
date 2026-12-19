import { BRAND, SERVICES, priceFor, serviceOrigin } from "@/lib/agent-config";

export async function GET() {
  const origin = serviceOrigin();
  const lines = [
    `# ${BRAND.name}`,
    "",
    BRAND.tagline,
    "",
    "For independent filmmakers, independent production companies, and anyone casting a film project.",
    "Instead of posting a flyer in a Facebook casting group and waiting for emails, hand the role to the agent:",
    "it digs Instagram, TikTok, Facebook, and X, ranks candidates by likelihood to say yes,",
    "and serves numbered batches of 5. The filmmaker picks numbers; picks get pitched; replies get worked.",
    "",
    "## Paid endpoint (x402, USDC on Base, no API key)",
    ...SERVICES.map(
      (s) => `- POST ${origin}/api/${s.slug} — ${priceFor(s)} per batch of 5. ${s.description}`,
    ),
    "",
    "Input: { city, role, character_description, date, paid_or_trade, production }",
    "character_description carries the call-sheet specifics (look, age, height, build, hair, skills).",
    "",
    "## Done-for-you layer",
    "DM outreach and reply handling run through the filmmaker's own accounts with their approval:",
    "$499 setup + first month, then $199/month, no auto-charge.",
    "",
    "## Add to your agent (MCP)",
    `ChatGPT / Claude custom connector: ${origin}/api/mcp (tools: casting_info, casting_batch).`,
    `Gemini / Grok / Perplexity / any agent: read ${origin}/skill.md, then use the x402 endpoint or card checkout.`,
    "MCP returns the dig plan and ordering routes; the paid dug batch is $2.00 via x402 or card. No free batches.",
    "",
    `Discovery: ${origin}/.well-known/x402, ${origin}/openapi.json, ${origin}/skill.md`,
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
