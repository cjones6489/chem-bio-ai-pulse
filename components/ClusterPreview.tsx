import Link from "next/link";
import type { OpportunityCluster } from "@/lib/types";

export function ClusterPreview({ clusters }: { clusters: OpportunityCluster[] }) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Opportunity clusters</p>
          <h2 className="mt-1 font-serif text-3xl">Where the bottlenecks concentrate</h2>
        </div>
        <Link href="/clusters" className="text-sm text-accent hover:underline">
          View all clusters
        </Link>
      </div>
      {clusters.length === 0 ? (
        <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
          No opportunity clusters are available.
        </p>
      ) : (
      <div className="grid gap-3 md:grid-cols-2">
        {clusters.map((cluster) => (
          <Link
            key={cluster.slug}
            href={`/clusters#${cluster.slug}`}
            className="border border-rule bg-paper-raised p-4 hover:border-accent"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif text-xl">{cluster.name}</h3>
              <span className="font-mono text-xs text-muted">{cluster.priority ?? "Unranked"}</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{cluster.bottleneckSummary}</p>
            <p className="mt-3 font-mono text-xs text-accent">
              {cluster.signalCount} {cluster.signalCount === 1 ? "signal" : "signals"}
            </p>
          </Link>
        ))}
      </div>
      )}
    </section>
  );
}
