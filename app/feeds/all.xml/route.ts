import { databaseErrorResponse, optionsResponse, requestOrigin, textResponse } from "@/lib/http";
import { RSS_LIMIT } from "@/lib/limits";
import { getSignals } from "@/lib/queries";
import { buildRssFeed } from "@/lib/rss";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const origin = requestOrigin(request);
    const items = (await getSignals()).slice(0, RSS_LIMIT);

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
  } catch {
    return databaseErrorResponse("text");
  }
}

export async function OPTIONS() {
  return optionsResponse();
}
