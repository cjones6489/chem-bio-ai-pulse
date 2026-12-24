import Link from "next/link";
import { RelevanceBadge } from "@/components/RelevanceBadge";
import { formatDate } from "@/lib/format";
import type { Signal } from "@/lib/types";

export function SignalCard({ signal }: { signal: Signal }) {
  return (
    <article className="border border-rule bg-paper-raised p-5">
      <div className="flex flex-wrap items-center gap-2">
        <RelevanceBadge relevance={signal.relevance} />
        {signal.pulseSlug ? (
          <Link href={`/pulses/${signal.pulseSlug}`} className="font-mono text-xs text-accent hover:underline">
            {signal.pulseName ?? signal.pulseSlug}
          </Link>
        ) : null}
        {signal.signalType ? <span className="text-xs text-muted">{signal.signalType}</span> : null}
      </div>

      <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">{signal.title}</h3>

      {signal.synopsis ? <p className="mt-3 text-[15px] leading-7 text-ink">{signal.synopsis}</p> : null}

      {signal.labAngle ? (
        <div className="mt-4 border-l-2 border-accent bg-accent-soft px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Lab / Opportunity Angle
          </p>
          <p className="mt-2 text-sm leading-6 text-ink">{signal.labAngle}</p>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {signal.authorHandle ? <span>@{signal.authorHandle.replace(/^@/, "")}</span> : null}
        <span>{formatDate(signal.publishedAt)}</span>
      </div>

      {signal.suggestedNextStep ? (
        <p className="mt-3 text-sm leading-6 text-ink">
          <span className="font-medium">Suggested next step. </span>
          {signal.suggestedNextStep}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {signal.xUrl ? (
          <a href={signal.xUrl} className="text-accent underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
            Original X post
          </a>
        ) : null}
        {signal.primarySourceUrl ? (
          <a
            href={signal.primarySourceUrl}
            className="text-accent underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Primary source
          </a>
        ) : null}
        {signal.primarySourceStatus ? <span className="text-muted">{signal.primarySourceStatus}</span> : null}
      </div>

      {signal.clusters.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {signal.clusters.map((cluster) => (
            <Link
              key={cluster.slug}
              href={`/clusters#${cluster.slug}`}
              className="border border-rule px-2 py-1 text-xs text-muted hover:border-accent hover:text-accent"
            >
              {cluster.name}
            </Link>
          ))}
        </div>
      ) : null}
    </article>
  );
}
