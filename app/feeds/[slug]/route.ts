import { optionsResponse, requestOrigin, textResponse } from "@/lib/http";
import { getPulse, getSignals, selectPulseSignals } from "@/lib/queries";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const pulse = await getPulse(slug);
  const origin = requestOrigin(request);

  if (!pulse) {
    return textResponse("Unknown pulse slug.", "text/plain; charset=utf-8", 404);
  }

  const items = selectPulseSignals(pulse, await getSignals());

  return textResponse(
    buildRssFeed({
      title: `${pulse.name} · Chem & Bio AI Pulse`,
      description: pulse.description ?? `Signals for the ${pulse.name} pulse.`,
      link: `${origin}/pulses/${pulse.slug}`,
      feedUrl: `${origin}/feeds/${pulse.slug}.xml`,
      items,
    }),
    "application/rss+xml; charset=utf-8",
  );
}

export async function OPTIONS() {
  return optionsResponse();
}
