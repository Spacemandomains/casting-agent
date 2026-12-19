import { paidRoute } from "@/lib/x402";
import { castingBatchHandler } from "@/lib/services/casting-batch";

export const { POST, GET } = paidRoute("casting-batch", castingBatchHandler);
