import { API_VERSION, generatedAt, jsonResponse, optionsResponse } from "@/lib/http";
import { getSignals } from "@/lib/queries";
import { toApiSignal } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = (await getSignals()).map(toApiSignal);

  return jsonResponse({
    apiVersion: API_VERSION,
    generatedAt: generatedAt(),
    count: items.length,
    items,
  });
}

export async function OPTIONS() {
  return optionsResponse();
}
