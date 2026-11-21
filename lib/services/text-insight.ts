import { NextRequest, NextResponse } from "next/server";
import { readJson, fail } from "../x402";

// ============================================================================
// EXAMPLE SERVICE 1 — Text Insight (works out of the box, no API key).
//
// This is the pattern every service follows:
//   1. Parse + validate the JSON input (400 = bad request, never charged).
//   2. Do the work. Any thrown error / fail() returns 502 = never charged.
//   3. Return JSON on success — only then does the x402 paywall settle.
// ============================================================================

const STOP_WORDS = new Set(
  "the a an and or but if then else of at by for with to in on is are was were be been it its this that these those as from".split(" "),
);

export async function textInsightHandler(
  request: NextRequest,
): Promise<NextResponse> {
  const parsed = await readJson(request);
  if ("error" in parsed) return parsed.error;

  const text = parsed.body.text;
  if (typeof text !== "string" || !text.trim()) {
    return NextResponse.json(
      { error: "Missing required field: text" },
      { status: 400 },
    );
  }
  if (text.length > 50_000) {
    return NextResponse.json(
      { error: "Text too long (50,000 characters max)" },
      { status: 400 },
    );
  }

  try {
    const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
    const wordCount = words.length;
    const sentences = Math.max(
      1,
      (text.match(/[.!?]+/g) ?? []).length,
    );
    const avgWordsPerSentence = wordCount / sentences;

    const freq = new Map<string, number>();
    for (const w of words) {
      if (w.length < 3 || STOP_WORDS.has(w)) continue;
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }
    const topKeywords = [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([w]) => w);

    const readability =
      avgWordsPerSentence <= 12
        ? "easy"
        : avgWordsPerSentence <= 20
          ? "standard"
          : "advanced";

    return NextResponse.json({
      wordCount,
      sentenceCount: sentences,
      readingTimeMinutes: Math.max(1, Math.round(wordCount / 200)),
      avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
      topKeywords,
      readability,
    });
  } catch (err) {
    return fail(err instanceof Error ? err.message : "Analysis failed");
  }
}
