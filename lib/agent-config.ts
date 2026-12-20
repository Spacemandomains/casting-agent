// Casting Agent — service registry. Homepage, OpenAPI, and
// /.well-known/x402 are generated from this list.

export interface ServiceDef {
  slug: string;
  name: string;
  serviceName: string;
  tags: string[];
  description: string;
  priceEnv: string;
  defaultPrice: string;
  inputExample: Record<string, unknown>;
  inputSchema: Record<string, { type: string; description: string }>;
  inputRequired: string[];
  outputExample: Record<string, unknown>;
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "casting-batch",
    name: "Casting Agent — actor, model, dancer talent casting, 5 candidates per batch",
    serviceName: "Casting Agent Talent Batches",
    tags: ["casting", "actor casting", "model casting", "dancer casting", "film production"],
    description:
      "AI casting agent for independent filmmakers and film production: cast actors, models, dancers, extras, and talent without posting a flyer. Give the city, role, and character specifics from your call sheet; get a platform-by-platform dig plan (Instagram, TikTok, Facebook, X), yes-likelihood ranking criteria, a numbered batch-of-5 format, and a pitch template. Candidates ranked by who would say yes. $2.00 per batch of 5. No flyer, no waiting on emails.",
    priceEnv: "PRICE_CASTING_BATCH",
    defaultPrice: "$2.00",
    inputExample: {
      city: "Houston",
      role: "Lead actor",
      character_description: "African American man, 5'10\", beard, 30s, commanding presence",
      date: "2027-03-15",
      paid_or_trade: "paid",
      production: "Independent feature, shooting in Houston",
    },
    inputSchema: {
      city: { type: "string", description: "City where talent must be based or able to work." },
      role: { type: "string", description: "Role being cast, e.g. lead actor, go-go dancer, model, extra." },
      character_description: {
        type: "string",
        description: "Character specifics from the call sheet: look, age range, height, build, hair, skills, wardrobe notes.",
      },
      date: { type: "string", description: "Shoot or casting-call date (YYYY-MM-DD if known)." },
      paid_or_trade: { type: "string", description: "'paid' or 'trade' (TFP: photos, footage, credit)." },
      production: { type: "string", description: "Production name/type and what the filmmaker has built." },
    },
    inputRequired: ["city", "role", "character_description"],
    outputExample: {
      batchSize: 5,
      pricePerBatch: "$2.00",
      digPlan: "Platform-by-platform search angles and hashtags for the role and city.",
      rankingCriteria: "Score by city match, character fit, recent relevant post, yes-likelihood.",
      batchFormat: "Numbered candidates 1-5; filmmaker picks numbers; next batch on request.",
      pitchTemplate: "Sells what the filmmaker built, how it helps the talent, what they'd be part of.",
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

export function serviceOrigin(): string {
  return (process.env.SERVICE_ORIGIN ?? "https://castingagent.vercel.app").replace(/\/$/, "");
}

export const BRAND = {
  name: process.env.SERVICE_NAME ?? "Casting Agent",
  tagline:
    process.env.SERVICE_TAGLINE ??
    "The AI casting agent for independent filmmakers. Stop posting flyers and waiting on emails — hand the role to the agent.",
};
