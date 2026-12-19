import { NextRequest, NextResponse } from "next/server";
import { buildCastingBatch } from "@/lib/services/casting-batch";

// MCP (streamable HTTP, stateless) — "add Casting Agent to your agent".
// ChatGPT / Claude custom connectors point here. Payment honesty: an MCP
// tool call cannot collect card or USDC inside those apps, so tools return
// the dig plan + batch system and route the PAID dug batch to the x402
// endpoint ($2 USDC, Bazaar-listed) or the human card checkout. No free
// unlimited batches, no instant candidate delivery claimed.

const ORIGIN = "https://castingagent.vercel.app";

const PAYMENT = {
  pricePerBatch: "$2.00 per batch of 5 candidates",
  agentDoor: `POST ${ORIGIN}/api/casting-batch — x402, $2.00 USDC on Base, Bazaar-listed, no API key`,
  humanDoor: "https://thesellingagent.vercel.app/products/castingbatch — $2.00 by card, no wallet, no account",
  dmDoor: 'DM "CAST" to @howtocreateabusinessatage50 on Instagram with the character brief',
  doneForYou: "$499 setup + first month, then $199/month, no auto-charge (DM CAST)",
  honestBoundary:
    "This MCP tool returns the dig plan, yes-likelihood ranking, batch-of-5 format, and pitch template. The actual dug batch of real candidates is paid, operated fulfillment: pay $2.00 via x402 or card, send the brief, get 5 ranked candidates same day on a complete brief. Pitches/DMs run from the filmmaker's own account with approval (done-for-you layer), never an automated blast.",
};

const TOOLS = [
  {
    name: "casting_info",
    description:
      "What Casting Agent is, pricing ($2.00 per batch of 5), and how to pay/order. Use when a filmmaker asks about casting actors, models, dancers, or extras without posting a flyer.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "casting_batch",
    description:
      "Build a casting dig plan for one role: platform-by-platform search angles (Instagram, TikTok, Facebook, X), ranking by likelihood to say yes, numbered batch-of-5 format, and pitch template. Returns the plan plus how to order the paid dug batch ($2.00). Requires city, role, character_description from the call sheet.",
    inputSchema: {
      type: "object",
      properties: {
        city: { type: "string", description: "City where talent must be based or able to work." },
        role: { type: "string", description: "Role being cast, e.g. lead actor, go-go dancer, model, extra." },
        character_description: {
          type: "string",
          description: "Character specifics from the call sheet: look, age range, height, build, hair, skills, wardrobe notes.",
        },
        date: { type: "string", description: "Shoot or casting-call date (YYYY-MM-DD if known)." },
        paid_or_trade: { type: "string", enum: ["paid", "trade"], description: "'paid' or 'trade' (TFP: photos, footage, credit)." },
        production: { type: "string", description: "Production name/type and what the filmmaker has built." },
      },
      required: ["city", "role", "character_description"],
      additionalProperties: false,
    },
  },
];

function rpc(id: unknown, result: unknown) {
  return NextResponse.json({ jsonrpc: "2.0", id: id ?? null, result });
}
function rpcError(id: unknown, code: number, message: string) {
  return NextResponse.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
}
function toolText(payload: unknown, isError = false) {
  return {
    content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
    ...(isError ? { isError: true } : {}),
  };
}

export async function POST(request: NextRequest) {
  let msg: { id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    msg = await request.json();
  } catch {
    return rpcError(null, -32700, "Parse error");
  }
  const { id, method, params } = msg;

  if (method === "initialize") {
    const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion : "2025-03-26";
    return rpc(id, {
      protocolVersion: requested,
      capabilities: { tools: {} },
      serverInfo: { name: "casting-agent", version: "1.0.0" },
      instructions:
        "Casting Agent casts actors/models/dancers/extras for independent filmmakers. Use casting_batch with the call-sheet character to get the dig plan; the paid dug batch is $2.00 via x402 or card checkout (see casting_info). Candidates are ranked by likelihood to say yes. Never promise instant candidates or free batches.",
    });
  }
  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return new NextResponse(null, { status: 202 });
  }
  if (method === "ping") return rpc(id, {});
  if (method === "tools/list") return rpc(id, { tools: TOOLS });
  if (method === "tools/call") {
    const name = params?.name;
    const args = (params?.arguments ?? {}) as Record<string, unknown>;
    if (name === "casting_info") {
      return rpc(id, toolText({
        service: "Casting Agent — AI casting for independent filmmakers",
        what: "Hand over the character from your call sheet; we dig Instagram, TikTok, Facebook, and X and return numbered batches of 5 candidates ranked by who would say yes. The talent you want never sees your Facebook-group flyer — they are not in the group.",
        ...PAYMENT,
        skill: `${ORIGIN}/skill.md`,
        mcp: `${ORIGIN}/api/mcp`,
      }));
    }
    if (name === "casting_batch") {
      const result = buildCastingBatch(args);
      if ("error" in result) return rpc(id, toolText(result, true));
      return rpc(id, toolText({ ...result, orderTheDugBatch: PAYMENT }));
    }
    return rpcError(id, -32602, `Unknown tool: ${String(name)}`);
  }
  return rpcError(id, -32601, `Method not found: ${String(method)}`);
}

export async function GET() {
  return NextResponse.json({
    name: "casting-agent",
    transport: "streamable-http (stateless JSON-RPC)",
    mcp: `${ORIGIN}/api/mcp`,
    tools: TOOLS.map((t) => t.name),
    skill: `${ORIGIN}/skill.md`,
    pricing: PAYMENT.pricePerBatch,
  });
}
