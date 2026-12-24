import { optionsResponse, requestOrigin, textResponse } from "@/lib/http";
import { getSignals } from "@/lib/queries";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const origin = requestOrigin(request);
  const items = await getSignals();

  return textResponse(
    buildRssFeed({
      title: "Chem & Bio AI Pulse",
      description: "Latest signals across AI chemistry, biology, and autonomous labs.",
      link: origin,
      feedUrl: `${origin}/feeds/all.xml`,
      items,
    }),
    "application/rss+xml; charset=utf-8",
  );
}

export async function OPTIONS() {
  return optionsResponse();
}
