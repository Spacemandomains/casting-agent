// ============================================================================
// AGENT CONFIG — the ONE file you edit to define your paid services.
//
// Every service you sell is an entry in SERVICES below. The homepage, the
// /openapi.json document, and the /.well-known/x402 discovery file are all
// generated from this list automatically — add a service here and it shows
// up everywhere, ready for the Coinbase Bazaar / Agentic Market catalogs.
//
// To add a new paid endpoint:
//   1. Add an entry here (slug, price, description, example input/output).
//   2. Create lib/services/<slug>.ts with your logic (copy an example).
//   3. Create app/api/<slug>/route.ts (copy an example route — 3 lines).
// Full walkthrough: docs/ADD-A-SERVICE.md
// ============================================================================

export interface ServiceDef {
  /** URL slug — the endpoint lives at /api/<slug> */
  slug: string;
  /** Display name for the homepage and catalogs */
  name: string;
  /** One-sentence pitch. This is what agent directories show buyers. */
  description: string;
  /** Env var that overrides the price, e.g. PRICE_TEXT_INSIGHT */
  priceEnv: string;
  /** Default price per call, e.g. "$0.05" */
  defaultPrice: string;
  /** Example JSON input — used in docs, OpenAPI, and Bazaar discovery */
  inputExample: Record<string, unknown>;
  /** JSON Schema properties for the input */
  inputSchema: Record<string, { type: string; description: string }>;
  /** Required input field names */
  inputRequired: string[];
  /** Example JSON output — used in docs, OpenAPI, and Bazaar discovery */
  outputExample: Record<string, unknown>;
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "text-insight",
    name: "Text Insight",
    description:
      "Analyze any text: word count, reading time, top keywords, and a readability estimate. Pay per call — no API key, no account.",
    priceEnv: "PRICE_TEXT_INSIGHT",
    defaultPrice: "$0.05",
    inputExample: { text: "Paste any article, post, or document text here." },
    inputSchema: {
      text: { type: "string", description: "The text to analyze (50,000 characters max)." },
    },
    inputRequired: ["text"],
    outputExample: {
      wordCount: 9,
      readingTimeMinutes: 1,
      topKeywords: ["article", "document", "paste"],
      readability: "standard",
    },
  },
  {
    slug: "api-bridge",
    name: "API Bridge (YOUR API HERE)",
    description:
      "Template bridge to any external API. Set UPSTREAM_API_URL and UPSTREAM_API_KEY, shape the request/response in lib/services/api-bridge.ts, rename this service, and it is ready to sell. Pay per call — no API key, no account.",
    priceEnv: "PRICE_API_BRIDGE",
    defaultPrice: "$0.25",
    inputExample: { query: "What should your API look up or do?" },
    inputSchema: {
      query: { type: "string", description: "The query or instruction for the upstream API." },
    },
    inputRequired: ["query"],
    outputExample: {
      query: "What should your API look up or do?",
      result: "Your upstream API result, shaped however you like.",
      source: "demo-mode",
    },
  },
];

export function getService(slug: string): ServiceDef {
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) throw new Error(`Unknown service slug in agent-config: ${slug}`);
  return svc;
}

export function priceFor(svc: ServiceDef): string {
  return process.env[svc.priceEnv] ?? svc.defaultPrice;
}

/** Public origin of this deployment, e.g. https://your-agent.vercel.app */
export function serviceOrigin(): string {
  return (process.env.SERVICE_ORIGIN ?? "http://localhost:3000").replace(/\/$/, "");
}

/** Brand shown on the homepage, OpenAPI doc, and catalog listings. */
export const BRAND = {
  name: process.env.SERVICE_NAME ?? "Your Agent Service",
  tagline:
    process.env.SERVICE_TAGLINE ??
    "Pay-per-call tools for AI agents. Plug in your API, set your price.",
};
