import { DatabaseNotice } from "@/components/DatabaseNotice";
import { SignalCard } from "@/components/SignalCard";
import { getClusters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Opportunity Clusters",
};

export default async function ClustersPage() {
  const clusters = await getClusters();

  return (
    <div className="space-y-6">
      <DatabaseNotice />
      <header className="border-b border-rule pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Opportunity clusters</p>
        <h1 className="mt-2 font-serif text-4xl">Bottlenecks worth building against</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
          Clusters group related signals around recurring lab, manufacturing, and market constraints.
        </p>
      </header>

      {clusters.length === 0 ? (
        <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
          No opportunity clusters are available.
        </p>
      ) : (
        <div className="space-y-6">
          {clusters.map((cluster) => (
            <article key={cluster.slug} id={cluster.slug} className="border border-rule bg-paper-raised p-5">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-serif text-3xl">{cluster.name}</h2>
                <span className="font-mono text-xs uppercase tracking-wide text-muted">
                  {cluster.priority ?? "Unranked"} priority
                </span>
                {cluster.status ? (
                  <span className="font-mono text-xs uppercase tracking-wide text-muted">{cluster.status}</span>
                ) : null}
              </div>
              {cluster.description ? <p className="mt-3 leading-7 text-ink">{cluster.description}</p> : null}
              {cluster.bottleneckSummary ? (
                <p className="mt-3 leading-7 text-muted">
                  <span className="font-medium text-ink">Bottleneck. </span>
                  {cluster.bottleneckSummary}
                </p>
              ) : null}
              {cluster.targetBuyers ? (
                <p className="mt-2 text-sm leading-6 text-muted">
                  <span className="font-medium text-ink">Target buyers. </span>
                  {cluster.targetBuyers}
                </p>
              ) : null}
              <p className="mt-3 font-mono text-xs text-accent">
                {cluster.signalCount} {cluster.signalCount === 1 ? "signal" : "signals"}
              </p>
              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-accent">Member signals</summary>
                <div className="mt-4 grid gap-4">
                  {cluster.signals.map((signal) => (
                    <SignalCard key={signal.id} signal={signal} />
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
