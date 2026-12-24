import { escapeXml, rfc822 } from "@/lib/format";
import type { Signal } from "@/lib/types";

export function buildRssFeed(options: {
  title: string;
  description: string;
  link: string;
  feedUrl: string;
  items: Signal[];
}): string {
  const itemsXml = options.items
    .map((signal) => {
      const description = [signal.synopsis, signal.labAngle ? `Lab / Opportunity Angle: ${signal.labAngle}` : null]
        .filter(Boolean)
        .join("\n\n");
      const link = signal.xUrl || signal.primarySourceUrl || options.link;
      const pubDate = rfc822(signal.publishedAt) ?? rfc822(signal.firstSeenAt);
      const pubDateXml = pubDate ? `\n      <pubDate>${escapeXml(pubDate)}</pubDate>` : "";

      return `    <item>
      <title>${escapeXml(signal.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(signal.id)}</guid>${pubDateXml}
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(options.title)}</title>
    <link>${escapeXml(options.link)}</link>
    <description>${escapeXml(options.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(new Date().toUTCString())}</lastBuildDate>
    <atom:link xmlns:atom="http://www.w3.org/2005/Atom" href="${escapeXml(options.feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
