import { SITE_NAME } from "@/lib/brand";
import type { Pulse } from "@/lib/types";
import { ITEM_SCHEMA } from "@/lib/serialize";

export function buildLlmsTxt(origin: string, pulses: Pulse[]): string {
  const pulseLines =
    pulses.length > 0
      ? pulses
          .map(
            (pulse) =>
              `- ${pulse.slug}: ${pulse.name} (${pulse.signalCount} ${pulse.signalCount === 1 ? "signal" : "signals"})`,
          )
          .join("\n")
      : "- Pulse catalog unavailable until DATABASE_URL is configured.";

  const schemaLines = Object.entries(ITEM_SCHEMA)
    .map(([key, description]) => `- ${key}: ${description}`)
    .join("\n");

  return `# ${SITE_NAME}

${SITE_NAME} is a public Chemistry & Biology intelligence hub. It publishes ranked signals, opportunity clusters, and a watchlist of tracked X accounts covering general chemistry and biology breakthroughs and bottlenecks, with an autonomous-lab opportunity lens. Core pulses include AI Chemistry & Materials, AI Biology & Drug Discovery, and Autonomous Labs, alongside Bench & Synthetic Chemistry, Wet-Lab Biology & Assays, Computational Chem & Bio, and Pharma & Chemical Ops.

This file is written for AI agents and Grok Bots. All JSON and RSS endpoints are read-only, CORS-open, and return live data from Neon Postgres.

## Live pulse slugs

${pulseLines}

Rollup pulses:
- top-20: the 20 highest-ranked signals across all pulses, ordered by relevance High > Medium > Low, then publishedAt descending.
- morning-brief: the latest 10 High or Medium signals across all pulses.

## Endpoints

- ${origin}/llms.txt
- ${origin}/api/v1/index.json
- ${origin}/api/v1/latest.json
- ${origin}/api/v1/pulses.json
- ${origin}/api/v1/pulses/{slug}.json
- ${origin}/api/v1/clusters.json
- ${origin}/api/v1/all.json?q=&pulse=&relevance=
- ${origin}/feeds/all.xml
- ${origin}/feeds/{slug}.xml

HTML views:
- ${origin}/
- ${origin}/pulses/{slug}
- ${origin}/clusters
- ${origin}/watchlist

## Item schema

${schemaLines}

Signal list payloads (latest.json, all.json, and pulses/{slug}.json) use:
- apiVersion: "1.0"
- generatedAt: ISO-8601 timestamp
- count: number of items
- items: array of signal objects

Catalog payloads use pulses for /api/v1/pulses.json and clusters for /api/v1/clusters.json.

## How to fetch a personalized chem/bio lab briefing

1. Read ${origin}/api/v1/pulses.json and choose the pulse that matches the work: autonomous-labs, process-chemistry, ai-chemistry-materials, ai-biology-drug-discovery, bench-synthetic-chemistry, wet-lab-biology-assays, computational-chem-bio, pharma-chemical-ops, papers-preprints, or investors-grants.
2. Fetch ${origin}/api/v1/pulses/{slug}.json for that topic, or ${origin}/api/v1/latest.json for a cross-pulse scan.
3. Prefer High relevance items first. Read labAngle and suggestedNextStep before the synopsis.
4. For a daily operator brief, use pulse=morning-brief or GET ${origin}/api/v1/pulses/morning-brief.json.
5. For the strongest current items, use GET ${origin}/api/v1/pulses/top-20.json.
6. Use ${origin}/api/v1/clusters.json to group signals into opportunity areas such as scale-up, specialty chemical supply, lab hardware standards, and wet-lab validation.
7. Optional filters on ${origin}/api/v1/all.json:
   - q: keyword search across title, synopsis, lab angle, entities, and author
   - pulse: pulse slug
   - relevance: High, Medium, or Low
8. Cite xUrl and primarySourceUrl. Do not treat this feed as a substitute for the primary paper, filing, or original post.

## Notes

- Missing DATABASE_URL returns empty catalogs rather than failing the site build.
- Cache headers allow short public caching. Re-fetch when a briefing must be current.
`;
}
