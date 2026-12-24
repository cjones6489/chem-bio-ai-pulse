import { SITE_NAME } from "@/lib/brand";
import { databaseErrorResponse, optionsResponse, requestOrigin, textResponse } from "@/lib/http";
import { RSS_LIMIT } from "@/lib/limits";
import { getPulse, getSignals, selectPulseSignals } from "@/lib/queries";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const pulse = await getPulse(slug);
    const origin = requestOrigin(request);

    if (!pulse) {
      return textResponse("Unknown pulse slug.", "text/plain; charset=utf-8", 404);
    }

    const items = selectPulseSignals(pulse, await getSignals()).slice(0, RSS_LIMIT);

    return textResponse(
      buildRssFeed({
        title: `${pulse.name} · ${SITE_NAME}`,
        description: pulse.description ?? `Signals for the ${pulse.name} pulse.`,
        link: `${origin}/pulses/${pulse.slug}`,
        feedUrl: `${origin}/feeds/${pulse.slug}.xml`,
        items,
      }),
      "application/rss+xml; charset=utf-8",
    );
  } catch {
    return databaseErrorResponse("text");
  }
}

export async function OPTIONS() {
  return optionsResponse();
}
