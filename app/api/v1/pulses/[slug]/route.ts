import { API_VERSION, databaseErrorResponse, generatedAt, jsonResponse, optionsResponse } from "@/lib/http";
import { ALL_LIMIT } from "@/lib/limits";
import { getPulse, getSignals, selectPulseSignals } from "@/lib/queries";
import { toApiSignal } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const pulse = await getPulse(slug);

    if (!pulse) {
      return jsonResponse(
        {
          apiVersion: API_VERSION,
          generatedAt: generatedAt(),
          error: `Unknown pulse slug: ${slug}`,
        },
        404,
      );
    }

    const items = selectPulseSignals(pulse, await getSignals()).slice(0, ALL_LIMIT).map(toApiSignal);

    return jsonResponse({
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      pulse: {
        slug: pulse.slug,
        name: pulse.name,
        description: pulse.description,
        feedType: pulse.feedType,
      },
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
