import type { ApiSignalItem, OpportunityCluster, Pulse, Signal } from "@/lib/types";

export function toApiSignal(signal: Signal): ApiSignalItem {
  return {
    id: signal.id,
    title: signal.title,
    synopsis: signal.synopsis,
    labAngle: signal.labAngle,
    signalType: signal.signalType,
    relevance: signal.relevance,
    suggestedNextStep: signal.suggestedNextStep,
    pulseSlug: signal.pulseSlug,
    pulseName: signal.pulseName,
    authorHandle: signal.authorHandle,
    authorName: signal.authorName,
    publishedAt: signal.publishedAt,
    xUrl: signal.xUrl,
    primarySourceUrl: signal.primarySourceUrl,
    primarySourceStatus: signal.primarySourceStatus,
    entities: signal.entities,
    alsoUrls: signal.alsoUrls,
    rank: signal.rank,
    clusters: signal.clusters,
  };
}

export function toApiPulse(pulse: Pulse, origin: string) {
  return {
    slug: pulse.slug,
    name: pulse.name,
    description: pulse.description,
    feedType: pulse.feedType,
    signalCount: pulse.signalCount,
    endpoints: {
      html: `${origin}/pulses/${pulse.slug}`,
      json: `${origin}/api/v1/pulses/${pulse.slug}.json`,
      rss: `${origin}/feeds/${pulse.slug}.xml`,
    },
  };
}

export function toApiCluster(cluster: OpportunityCluster) {
  return {
    id: cluster.id,
    slug: cluster.slug,
    name: cluster.name,
    description: cluster.description,
    bottleneckSummary: cluster.bottleneckSummary,
    targetBuyers: cluster.targetBuyers,
    signalCount: cluster.signalCount,
    priority: cluster.priority,
    status: cluster.status,
    updatedAt: cluster.updatedAt,
    signals: cluster.signals.map((signal) => ({
      id: signal.id,
      title: signal.title,
      relevance: signal.relevance,
      pulseSlug: signal.pulseSlug,
      synopsis: signal.synopsis,
    })),
  };
}

export const ITEM_SCHEMA = {
  id: "16-character signal identifier",
  title: "Short headline for the signal",
  synopsis: "Neutral summary of the source post or paper",
  labAngle: "Lab or opportunity interpretation for chemistry, biology, or autonomous labs",
  signalType: "Category such as Market Signal or Bottleneck / Pain Point",
  relevance: "High, Medium, or Low",
  suggestedNextStep: "Recommended follow-up for a lab or operator",
  pulseSlug: "Topic pulse slug",
  pulseName: "Human-readable pulse name",
  authorHandle: "X handle without requiring the @ prefix in storage",
  authorName: "Display name of the source author",
  publishedAt: "ISO-8601 timestamp of the source item",
  xUrl: "Canonical X post URL",
  primarySourceUrl: "Primary source URL when available",
  primarySourceStatus: "Human-readable primary source note",
  entities: "Comma-separated people, companies, or topics",
  alsoUrls: "Additional related URLs",
  rank: "Optional editorial rank, lower is stronger",
  clusters: "Linked opportunity clusters as { slug, name }",
};
