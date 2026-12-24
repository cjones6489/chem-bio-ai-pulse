import { API_VERSION, databaseErrorResponse, generatedAt, jsonResponse, optionsResponse } from "@/lib/http";
import { ALL_LIMIT } from "@/lib/limits";
import { applySignalFilters, getPulse, getSignals, selectPulseSignals } from "@/lib/queries";
import { toApiSignal } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const pulseSlug = url.searchParams.get("pulse") ?? undefined;
    const relevance = url.searchParams.get("relevance") ?? undefined;

    let signals = await getSignals();

    if (pulseSlug) {
      const pulse = await getPulse(pulseSlug);
      signals = pulse ? selectPulseSignals(pulse, signals) : [];
    }

    const items = applySignalFilters(signals, { q, relevance, limit: ALL_LIMIT }).map(toApiSignal);

    return jsonResponse({
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      count: items.length,
      filters: {
        q: q ?? null,
        pulse: pulseSlug ?? null,
        relevance: relevance ?? null,
      },
      items,
    });
  } catch {
    return databaseErrorResponse();
  }
}

export async function OPTIONS() {
  return optionsResponse();
}
