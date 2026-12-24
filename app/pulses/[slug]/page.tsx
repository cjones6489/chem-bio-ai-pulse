import Link from "next/link";
import { notFound } from "next/navigation";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { SignalCard } from "@/components/SignalCard";
import { getPulse, getSignals, selectPulseSignals } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pulse = await getPulse(slug);
  return {
    title: pulse?.name ?? "Pulse",
  };
}

export default async function PulsePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pulse = await getPulse(slug);

  if (!pulse) {
    notFound();
  }

  const signals = selectPulseSignals(pulse, await getSignals());
  const rollupNote =
    pulse.slug === "top-20"
      ? "Top 20 signals ordered by relevance High, then Medium, then Low, and by publication date within each band."
      : pulse.slug === "morning-brief"
        ? "Latest 10 High and Medium signals across all pulses."
        : null;

  return (
    <div className="space-y-6">
      <DatabaseNotice />
      <p className="text-sm">
        <Link href="/" className="text-accent hover:underline">
          Back to all signals
        </Link>
      </p>
      <header className="border-b border-rule pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          {pulse.feedType === "rollup" ? "Rollup pulse" : "Topic pulse"}
        </p>
        <h1 className="mt-2 font-serif text-4xl">{pulse.name}</h1>
        {pulse.description ? <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{pulse.description}</p> : null}
        {rollupNote ? <p className="mt-3 text-sm text-muted">{rollupNote}</p> : null}
        <p className="mt-4 font-mono text-xs text-accent">
          {signals.length} {signals.length === 1 ? "signal" : "signals"}
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <a href={`/api/v1/pulses/${pulse.slug}.json`} className="text-accent hover:underline">
            JSON
          </a>
          <a href={`/feeds/${pulse.slug}.xml`} className="text-accent hover:underline">
            RSS
          </a>
        </div>
      </header>
      <section className="space-y-4">
        <h2 className="font-serif text-2xl">Signals</h2>
        {signals.length === 0 ? (
          <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
            No signals are currently assigned to this pulse.
          </p>
        ) : (
          signals.map((signal) => <SignalCard key={signal.id} signal={signal} />)
        )}
      </section>
    </div>
  );
}
