import Link from "next/link";
import type { Pulse } from "@/lib/types";

export function PulseGrid({ pulses }: { pulses: Pulse[] }) {
  if (pulses.length === 0) {
    return (
      <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
        No active pulses are available.
      </p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {pulses.map((pulse) => (
        <Link
          key={pulse.slug}
          href={`/pulses/${pulse.slug}`}
          className="border border-rule bg-paper-raised p-4 hover:border-accent"
        >
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
            {pulse.feedType === "rollup" ? "Rollup" : "Topic pulse"}
          </p>
          <h3 className="mt-2 font-serif text-xl leading-snug">{pulse.name}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{pulse.description}</p>
          <p className="mt-4 font-mono text-xs text-accent">
            {pulse.signalCount} {pulse.signalCount === 1 ? "signal" : "signals"}
          </p>
        </Link>
      ))}
    </div>
  );
}
