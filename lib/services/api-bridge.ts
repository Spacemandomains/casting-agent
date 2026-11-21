import { NextRequest, NextResponse } from "next/server";
import { readJson, fail } from "../x402";

// ============================================================================
// EXAMPLE SERVICE 2 — API Bridge (the fill-in-the-blank service).
//
// Point this at ANY external API and resell it per call to AI agents:
//
//   1. Set in .env / Vercel:
//        UPSTREAM_API_URL=https://api.example.com/v1/endpoint
//        UPSTREAM_API_KEY=...            (your key — buyers never see it)
//   2. Shape the request in callUpstreamApi() and the response in
//      shapeResult() below — those two functions are the ONLY places
//      most sellers ever need to touch.
//   3. Rename the service in lib/agent-config.ts (slug, name, price).
//
// With no upstream configured, the endpoint runs in DEMO MODE and returns
// an explanatory result, so buyers of this template can test the full
// payment flow before wiring a real API.
// ============================================================================

async function callUpstreamApi(query: string): Promise<unknown> {
  const url = process.env.UPSTREAM_API_URL;
  const key = process.env.UPSTREAM_API_KEY;
  if (!url) return null; // demo mode

  // --- EDIT THIS REQUEST to match your API ---------------------------------
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) {
    throw new Error(`Upstream API failed: HTTP ${res.status}`);
  }
  return res.json();
  // --------------------------------------------------------------------------
}

function shapeResult(query: string, upstream: unknown) {
  // --- EDIT THIS RESPONSE SHAPE to match what you want to sell -------------
  if (upstream === null) {
    return {
      query,
      result:
        "Demo mode: set UPSTREAM_API_URL (and UPSTREAM_API_KEY if needed) to connect a real API. This response proves the endpoint, validation, and payment flow all work.",
      source: "demo-mode",
    };
  }
  return { query, result: upstream, source: "upstream-api" };
  // --------------------------------------------------------------------------
}

export async function apiBridgeHandler(
  request: NextRequest,
): Promise<NextResponse> {
  const parsed = await readJson(request);
  if ("error" in parsed) return parsed.error;

  const query = parsed.body.query;
  if (typeof query !== "string" || !query.trim()) {
    return NextResponse.json(
      { error: "Missing required field: query" },
      { status: 400 },
    );
  }

  try {
    const upstream = await callUpstreamApi(query);
    return NextResponse.json(shapeResult(query, upstream));
  } catch (err) {
    // 502 -> the buyer is NOT charged for a failed call.
    return fail(err instanceof Error ? err.message : "Upstream call failed");
  }
}
