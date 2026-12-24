import { ClusterPreview } from "@/components/ClusterPreview";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { PulseGrid } from "@/components/PulseGrid";
import { SignalFeed } from "@/components/SignalFeed";
import { formatDateTime } from "@/lib/format";
import { HOME_FEED_LIMIT } from "@/lib/limits";
import { getClusters, getDashboardStats, getPulses, getSignalTypes, getSignals } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [stats, pulses, signals, clusters, signalTypes] = await Promise.all([
    getDashboardStats(),
    getPulses(),
    getSignals(),
    getClusters(),
    getSignalTypes(),
  ]);

  return (
    <div className="space-y-10">
      <DatabaseNotice />

      <section className="border-b border-rule pb-8">
        <p className="max-w-3xl text-lg leading-8 text-muted">
          A public briefing desk for AI chemistry, biology, and autonomous labs. Signals are drawn
          from tracked X accounts and primary sources, then grouped into opportunity clusters.
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat label="Signals" value={String(stats.signalCount)} />
          <Stat label="Clusters" value={String(stats.clusterCount)} />
          <Stat label="Watchlist accounts" value={String(stats.watchlistCount)} />
          <Stat label="Last updated" value={formatDateTime(stats.lastUpdated)} />
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a href="/clusters" className="text-accent hover:underline">
            Clusters
          </a>
          <a href="/watchlist" className="text-accent hover:underline">
            Watchlist
          </a>
          <a href="/llms.txt" className="text-accent hover:underline">
            llms.txt
          </a>
          <a href="/api/v1/latest.json" className="text-accent hover:underline">
            latest.json
          </a>
          <a href="/feeds/all.xml" className="text-accent hover:underline">
            all.xml
          </a>
        </div>
      </section>

      <section>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Pulses</p>
        <h2 className="mt-1 font-serif text-3xl">Follow a lane of the field</h2>
        <div className="mt-5">
          <PulseGrid pulses={pulses} />
        </div>
      </section>

      <section>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Signals feed</p>
        <h2 className="mt-1 mb-5 font-serif text-3xl">Latest ranked items</h2>
        {signals.length > HOME_FEED_LIMIT ? (
          <p className="mb-4 text-sm text-muted">
            Showing the newest {HOME_FEED_LIMIT} signals. Use{" "}
            <a href="/api/v1/all.json" className="text-accent hover:underline">
              /api/v1/all.json
            </a>{" "}
            for a larger filtered window.
          </p>
        ) : null}
        <SignalFeed signals={signals.slice(0, HOME_FEED_LIMIT)} pulses={pulses} signalTypes={signalTypes} />
      </section>

      <ClusterPreview clusters={clusters} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-rule bg-paper-raised px-4 py-3">
      <dt className="font-mono text-[11px] uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 font-serif text-2xl leading-tight">{value}</dd>
    </div>
  );
}
