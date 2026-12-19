import { NextRequest, NextResponse } from "next/server";
import { readJson, fail } from "../x402";

// Casting Batch: turns a call-sheet brief into the exact dig the agent runs —
// platform angles, ranking by likelihood to say yes, batch-of-5 format, and
// the pitch. $2.00 per batch of 5 candidates.

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function buildCastingBatch(b: Record<string, unknown>) {
  const city = typeof b.city === "string" ? b.city.trim() : "";
  const role = typeof b.role === "string" ? b.role.trim() : "";
  const character = typeof b.character_description === "string" ? b.character_description.trim() : "";
  if (!city || !role || !character) {
    return { error: "Missing required fields: city, role, character_description" } as const;
  }
  const date = typeof b.date === "string" ? b.date : "TBD — confirm before outreach";
  const terms = b.paid_or_trade === "trade" ? "trade" : "paid";
  const production = typeof b.production === "string" && b.production.trim()
    ? b.production.trim()
    : "independent production";
  const c = slug(city);
  const r = slug(role);

  return {
      brief: { city, role, character_description: character, date, paid_or_trade: terms, production },
      batchSize: 5,
      pricePerBatch: "$2.00",
      digPlan: {
        order: [
          "1. Direct role hashtags first — people already doing the thing.",
          "2. Adjacent scenes next (nightlife, dance classes, runway/fashion shows, acting classes) — closest real-world fit.",
          "3. Tagged-by locals: photographers, MUAs, venues, and studios in the city who tag talent.",
          "4. Facebook casting groups last — that is where the flyer already failed.",
        ],
        instagram: [
          `#${c}${r}`, `#${c}model`, `#${c}actor`, `#${c}casting`,
          `#${r}`, `#${c}talent`, `#newface${c}`,
          `Search bio text: "${city}" + role keywords from: ${character}`,
        ],
        tiktok: [
          `#${c}${r}`, `#${c}actor`, `#${c}model`,
          `Search: ${city} ${role} audition / scene / monologue / dance class`,
        ],
        facebook: [
          `${city} casting and auditions groups`,
          `${city} actors / models / performers groups`,
          "Mine commenters on recent casting posts — they already raised a hand.",
        ],
        x: [`#${c}casting`, `#${c}film`, `Search: ${city} ${role} casting call`],
        characterFilters: [
          `Match against the call sheet, in this order: ${character}`,
          "City match in bio or recent post location beats follower count.",
          "Recent relevant post (last 30 days) beats a polished but dormant profile.",
        ],
      },
      rankingCriteria: {
        score: "Rank by likelihood to say yes, not just look.",
        factors: [
          terms === "trade"
            ? "Trade: smaller/newer accounts still building a portfolio rank first; large established accounts are long shots."
            : "Paid: working talent with bookings/collabs in bio rank first; state the rate in the pitch.",
          "Explicit city in bio or recent local work.",
          "Character fit to the call-sheet description.",
          "Reachable: open DMs or a bookings contact in bio.",
          "No fit-screening beyond the character description the filmmaker supplied.",
        ],
      },
      batchFormat: {
        size: 5,
        fields: ["number", "name", "handle + profile link", "followers", "why this person (one line)", "relevant post link", "yes-likelihood: high/medium/long-shot"],
        flow: "Filmmaker replies with numbers. Picks get pitched; unpicked stay stored for the next batch. Next batch of 5 = another $2.00.",
      },
      pitchTemplate: [
        `Hi [name] — I'm casting [role] for ${production} in ${city}, ${date}.`,
        "Sell what you built: [production, studio, prior work — true proof only, no invented sales or audience].",
        terms === "trade"
          ? "Trade terms, concrete: edited photos, copy of footage, credit/tag on the launch — portfolio material you keep."
          : "Paid terms, concrete: [rate], [hours], [location] — no vague 'exposure'.",
        `The character: ${character}. Your [specific post/work] is why I'm writing you, not a flyer.`,
        "What you'd be part of: [the film/project and where it goes]. One spot plus one backup — can you make [date]?",
      ].join("\n"),
      replyHandling: [
        "Screen every yes for: date availability, location, wardrobe/kit the role needs, paid-or-trade understood, cast vs backup.",
        "Answer routine questions from the brief only. Money changes, date changes, or guaranteed spots go back to the filmmaker.",
        "Monitor replies on a cadence until the role is cast plus one backup.",
      ],
      honestBoundary:
        "This returns the dig plan, ranking, batch format, and pitch. The dug batch of real candidates is the paid, operated fulfillment ($2.00/batch). Sending DMs runs through the filmmaker's own accounts with their approval — that is the done-for-you Casting Agent layer ($499 setup + first month, then $199/month, no auto-charge), not an automated blast.",
  };
}

export async function castingBatchHandler(request: NextRequest): Promise<NextResponse> {
  const parsed = await readJson(request);
  if ("error" in parsed) return parsed.error;
  try {
    const result = buildCastingBatch(parsed.body);
    if ("error" in result) return NextResponse.json(result, { status: 400 });
    return NextResponse.json(result);
  } catch (err) {
    return fail(err instanceof Error ? err.message : "Casting batch failed");
  }
}
