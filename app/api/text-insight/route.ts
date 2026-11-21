import { paidRoute } from "@/lib/x402";
import { textInsightHandler } from "@/lib/services/text-insight";

// This is the whole route file for a paid service: one line.
// Add-a-service walkthrough: docs/ADD-A-SERVICE.md
export const { POST, GET } = paidRoute("text-insight", textInsightHandler);
