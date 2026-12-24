import { API_VERSION, databaseErrorResponse, generatedAt, jsonResponse, optionsResponse } from "@/lib/http";
import { LATEST_LIMIT } from "@/lib/limits";
import { getSignals } from "@/lib/queries";
import { toApiSignal } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = (await getSignals()).slice(0, LATEST_LIMIT).map(toApiSignal);

    return jsonResponse({
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      count: items.length,
      items,
    });
  } catch {
    return databaseErrorResponse();
  }
}

export async function OPTIONS() {
  return optionsResponse();
}
