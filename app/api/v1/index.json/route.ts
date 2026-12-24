import {
  API_VERSION,
  databaseErrorResponse,
  generatedAt,
  jsonResponse,
  optionsResponse,
  requestOrigin,
} from "@/lib/http";
import { ITEM_SCHEMA } from "@/lib/serialize";
import { SITE_NAME } from "@/lib/brand";
import { getPulseCatalog } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const origin = requestOrigin(request);
    const pulses = await getPulseCatalog();

    return jsonResponse({
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      name: SITE_NAME,
      description:
        "Open read-only API for Chemistry & Biology intelligence, covering breakthroughs, bottlenecks, and autonomous-lab opportunities.",
      documentation: `${origin}/llms.txt`,
      endpoints: {
        index: `${origin}/api/v1/index.json`,
        latest: `${origin}/api/v1/latest.json`,
        pulses: `${origin}/api/v1/pulses.json`,
        pulse: `${origin}/api/v1/pulses/{slug}.json`,
        clusters: `${origin}/api/v1/clusters.json`,
        all: `${origin}/api/v1/all.json?q=&pulse=&relevance=`,
        rssAll: `${origin}/feeds/all.xml`,
        rssPulse: `${origin}/feeds/{slug}.xml`,
      },
      pulses: pulses.map((pulse) => pulse.slug),
      itemSchema: ITEM_SCHEMA,
    });
  } catch {
    return databaseErrorResponse();
  }
}

export async function OPTIONS() {
  return optionsResponse();
}
