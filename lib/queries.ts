import { cache } from "react";
import { withDb } from "@/lib/db";
import { comparePublishedDesc, relevanceRank, toIso } from "@/lib/format";
import type {
  ClusterRef,
  DashboardStats,
  OpportunityCluster,
  Pulse,
  Relevance,
  Signal,
  SignalFilters,
  WatchlistAccount,
} from "@/lib/types";

type SqlRow = Record<string, unknown>;

const ROLLUP_SLUGS = new Set(["top-20", "morning-brief"]);

function asString(value: unknown): string | null {
  if (value == null) {
    return null;
  }
  return String(value);
}

function asNumber(value: unknown): number | null {
  if (value == null || value === "") {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function asRelevance(value: unknown): Relevance | null {
  return value === "High" || value === "Medium" || value === "Low" ? value : null;
}

function asBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") {
    return value;
  }
  if (value == null) {
    return fallback;
  }
  return Boolean(value);
}

function asUrlList(value: unknown): string[] {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).filter(Boolean);
  }
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed) ? parsed.map((item) => String(item)).filter(Boolean) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function mapPulse(row: SqlRow, signalCount = 0): Pulse {
  return {
    slug: String(row.slug),
    name: String(row.name),
    description: asString(row.description),
    xListId: asString(row.x_list_id),
    feedType: asString(row.feed_type),
    sortOrder: asNumber(row.sort_order),
    active: asBoolean(row.active, true),
    createdAt: toIso(row.created_at),
    signalCount,
  };
}

function mapSignal(row: SqlRow, clusters: ClusterRef[] = []): Signal {
  return {
    id: String(row.id),
    postId: asString(row.post_id),
    pulseSlug: asString(row.pulse_slug),
    pulseName: asString(row.pulse_name),
    title: asString(row.title) ?? "Untitled signal",
    synopsis: asString(row.synopsis),
    labAngle: asString(row.lab_angle),
    signalType: asString(row.signal_type),
    relevance: asRelevance(row.relevance),
    suggestedNextStep: asString(row.suggested_next_step),
    primarySourceUrl: asString(row.primary_source_url),
    primarySourceStatus: asString(row.primary_source_status),
    entities: asString(row.entities),
    xUrl: asString(row.x_url),
    alsoUrls: asUrlList(row.also_urls),
    rank: asNumber(row.rank),
    publishedAt: toIso(row.published_at),
    editionAt: toIso(row.edition_at),
    firstSeenAt: toIso(row.first_seen_at),
    authorHandle: asString(row.author_handle),
    authorName: asString(row.author_name),
    clusters,
  };
}

function matchesQuery(signal: Signal, q: string): boolean {
  const haystack = [
    signal.title,
    signal.synopsis,
    signal.labAngle,
    signal.signalType,
    signal.entities,
    signal.authorHandle,
    signal.authorName,
    signal.pulseName,
    signal.pulseSlug,
    signal.suggestedNextStep,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(q.toLowerCase());
}

export function applySignalFilters(signals: Signal[], filters: SignalFilters = {}): Signal[] {
  const q = filters.q?.trim();
  const pulse = filters.pulse?.trim();
  const relevance = filters.relevance?.trim();
  const signalType = filters.signalType?.trim();

  let result = signals;

  if (pulse && !ROLLUP_SLUGS.has(pulse)) {
    result = result.filter((signal) => signal.pulseSlug === pulse);
  }

  if (relevance) {
    result = result.filter((signal) => signal.relevance === relevance);
  }

  if (signalType) {
    result = result.filter((signal) => signal.signalType === signalType);
  }

  if (q) {
    result = result.filter((signal) => matchesQuery(signal, q));
  }

  if (typeof filters.limit === "number") {
    result = result.slice(0, filters.limit);
  }

  return result;
}

export function sortTopSignals(signals: Signal[]): Signal[] {
  return [...signals].sort((a, b) => {
    const relevanceDelta = relevanceRank(a.relevance) - relevanceRank(b.relevance);
    if (relevanceDelta !== 0) {
      return relevanceDelta;
    }
    return comparePublishedDesc(a.publishedAt, b.publishedAt);
  });
}

export function selectPulseSignals(pulse: Pulse, signals: Signal[]): Signal[] {
  if (pulse.slug === "top-20") {
    return sortTopSignals(signals).slice(0, 20);
  }

  if (pulse.slug === "morning-brief") {
    return signals
      .filter((signal) => signal.relevance === "High" || signal.relevance === "Medium")
      .sort((a, b) => comparePublishedDesc(a.publishedAt, b.publishedAt))
      .slice(0, 10);
  }

  return signals
    .filter((signal) => signal.pulseSlug === pulse.slug)
    .sort((a, b) => comparePublishedDesc(a.publishedAt, b.publishedAt));
}

const loadClusterMap = cache(async (): Promise<Map<string, ClusterRef[]>> => {
  return withDb(new Map<string, ClusterRef[]>(), async (sql) => {
    const rows = (await sql`
      SELECT sc.signal_id, oc.slug, oc.name
      FROM signal_clusters sc
      JOIN opportunity_clusters oc ON oc.id = sc.cluster_id
      ORDER BY oc.name
    `) as SqlRow[];

    const map = new Map<string, ClusterRef[]>();
    for (const row of rows) {
      const signalId = String(row.signal_id);
      const list = map.get(signalId) ?? [];
      list.push({ slug: String(row.slug), name: String(row.name) });
      map.set(signalId, list);
    }
    return map;
  });
});

export const getSignals = cache(async (): Promise<Signal[]> => {
  const clusterMap = await loadClusterMap();

  return withDb([] as Signal[], async (sql) => {
    const rows = (await sql`
      SELECT
        s.id,
        s.post_id,
        s.pulse_slug,
        p.name AS pulse_name,
        s.title,
        s.synopsis,
        s.lab_angle,
        s.signal_type,
        s.relevance,
        s.suggested_next_step,
        s.primary_source_url,
        s.primary_source_status,
        s.entities,
        s.x_url,
        s.also_urls,
        s.rank,
        s.published_at,
        s.edition_at,
        s.first_seen_at,
        rp.author_handle,
        rp.author_name
      FROM signals s
      LEFT JOIN pulses p ON p.slug = s.pulse_slug
      LEFT JOIN raw_posts rp ON rp.post_id = s.post_id
      ORDER BY s.published_at DESC NULLS LAST, s.first_seen_at DESC NULLS LAST
    `) as SqlRow[];

    return rows.map((row) => mapSignal(row, clusterMap.get(String(row.id)) ?? []));
  });
});

export const getPulseCatalog = cache(async (): Promise<Array<Pick<Pulse, "slug" | "name">>> => {
  return withDb([] as Array<Pick<Pulse, "slug" | "name">>, async (sql) => {
    const rows = (await sql`
      SELECT slug, name
      FROM pulses
      WHERE active IS DISTINCT FROM false
      ORDER BY sort_order NULLS LAST, name
    `) as SqlRow[];

    return rows.map((row) => ({
      slug: String(row.slug),
      name: String(row.name),
    }));
  });
});

export const getPulses = cache(async (): Promise<Pulse[]> => {
  const signals = await getSignals();

  return withDb([] as Pulse[], async (sql) => {
    const rows = (await sql`
      SELECT slug, name, description, x_list_id, feed_type, sort_order, active, created_at
      FROM pulses
      WHERE active IS DISTINCT FROM false
      ORDER BY sort_order NULLS LAST, name
    `) as SqlRow[];

    return rows.map((row) => {
      const pulse = mapPulse(row);
      pulse.signalCount = selectPulseSignals(pulse, signals).length;
      return pulse;
    });
  });
});

export const getPulse = cache(async (slug: string): Promise<Pulse | null> => {
  return withDb(null as Pulse | null, async (sql) => {
    const rows = (await sql`
      SELECT slug, name, description, x_list_id, feed_type, sort_order, active, created_at
      FROM pulses
      WHERE slug = ${slug}
        AND active IS DISTINCT FROM false
      LIMIT 1
    `) as SqlRow[];

    const row = rows[0];
    if (!row) {
      return null;
    }

    const pulse = mapPulse(row);
    pulse.signalCount = selectPulseSignals(pulse, await getSignals()).length;
    return pulse;
  });
});

export const getClusters = cache(async (): Promise<OpportunityCluster[]> => {
  const signals = await getSignals();
  const signalsById = new Map(signals.map((signal) => [signal.id, signal]));

  return withDb([] as OpportunityCluster[], async (sql) => {
    const clusterRows = (await sql`
      SELECT id, slug, name, description, bottleneck_summary, target_buyers, signal_count, priority, status, updated_at
      FROM opportunity_clusters
      ORDER BY
        CASE priority WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 WHEN 'Low' THEN 3 ELSE 4 END,
        name
    `) as SqlRow[];

    const membership = (await sql`
      SELECT signal_id, cluster_id
      FROM signal_clusters
    `) as SqlRow[];

    const membersByCluster = new Map<number, Signal[]>();
    for (const row of membership) {
      const clusterId = Number(row.cluster_id);
      const signal = signalsById.get(String(row.signal_id));
      if (!signal) {
        continue;
      }
      const list = membersByCluster.get(clusterId) ?? [];
      list.push(signal);
      membersByCluster.set(clusterId, list);
    }

    return clusterRows.map((row) => {
      const id = Number(row.id);
      const members = (membersByCluster.get(id) ?? []).sort((a, b) =>
        comparePublishedDesc(a.publishedAt, b.publishedAt),
      );

      return {
        id,
        slug: String(row.slug),
        name: String(row.name),
        description: asString(row.description),
        bottleneckSummary: asString(row.bottleneck_summary),
        targetBuyers: asString(row.target_buyers),
        signalCount: members.length || asNumber(row.signal_count) || 0,
        priority: asString(row.priority),
        status: asString(row.status),
        updatedAt: toIso(row.updated_at),
        signals: members,
      };
    });
  });
});

export const getWatchlist = cache(async (): Promise<WatchlistAccount[]> => {
  return withDb([] as WatchlistAccount[], async (sql) => {
    const rows = (await sql`
      SELECT
        w.id,
        w.handle,
        w.display_name,
        w.pulse_slug,
        p.name AS pulse_name,
        w.role_summary,
        w.priority_tier,
        w.active,
        w.added_at
      FROM watchlist_accounts w
      LEFT JOIN pulses p ON p.slug = w.pulse_slug
      WHERE w.active IS DISTINCT FROM false
      ORDER BY
        p.sort_order NULLS LAST,
        CASE w.priority_tier WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 WHEN 'Low' THEN 3 ELSE 4 END,
        w.handle
    `) as SqlRow[];

    return rows.map((row) => ({
      id: Number(row.id),
      handle: String(row.handle),
      displayName: asString(row.display_name),
      pulseSlug: asString(row.pulse_slug),
      pulseName: asString(row.pulse_name),
      roleSummary: asString(row.role_summary),
      priorityTier: asString(row.priority_tier),
      active: asBoolean(row.active, true),
      addedAt: toIso(row.added_at),
    }));
  });
});

export const getDashboardStats = cache(async (): Promise<DashboardStats> => {
  return withDb(
    { signalCount: 0, clusterCount: 0, watchlistCount: 0, lastUpdated: null },
    async (sql) => {
      const rows = (await sql`
        SELECT
          (SELECT COUNT(*) FROM signals) AS signal_count,
          (SELECT COUNT(*) FROM opportunity_clusters) AS cluster_count,
          (SELECT COUNT(*) FROM watchlist_accounts WHERE active IS DISTINCT FROM false) AS watchlist_count,
          GREATEST(
            (SELECT MAX(first_seen_at) FROM signals),
            (SELECT MAX(ingested_at) FROM raw_posts),
            (SELECT MAX(updated_at) FROM opportunity_clusters)
          ) AS last_updated
      `) as SqlRow[];

      const row = rows[0] ?? {};
      return {
        signalCount: asNumber(row.signal_count) ?? 0,
        clusterCount: asNumber(row.cluster_count) ?? 0,
        watchlistCount: asNumber(row.watchlist_count) ?? 0,
        lastUpdated: toIso(row.last_updated),
      };
    },
  );
});

export const getSignalTypes = cache(async (): Promise<string[]> => {
  const signals = await getSignals();
  return [...new Set(signals.map((signal) => signal.signalType).filter((value): value is string => Boolean(value)))].sort();
});
