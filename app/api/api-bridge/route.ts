import { paidRoute } from "@/lib/x402";
import { apiBridgeHandler } from "@/lib/services/api-bridge";

export const { POST, GET } = paidRoute("api-bridge", apiBridgeHandler);
