"use client";

import { useMemo, useState } from "react";
import { SignalCard } from "@/components/SignalCard";
import type { Pulse, Signal } from "@/lib/types";

type SignalFeedProps = {
  signals: Signal[];
  pulses: Pulse[];
  signalTypes: string[];
};

export function SignalFeed({ signals, pulses, signalTypes }: SignalFeedProps) {
  const [query, setQuery] = useState("");
  const [relevance, setRelevance] = useState("all");
  const [pulse, setPulse] = useState("all");
  const [signalType, setSignalType] = useState("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return signals.filter((signal) => {
      if (relevance !== "all" && signal.relevance !== relevance) {
        return false;
      }
      if (pulse !== "all" && signal.pulseSlug !== pulse) {
        return false;
      }
      if (signalType !== "all" && signal.signalType !== signalType) {
        return false;
      }
      if (!needle) {
        return true;
      }

      const haystack = [
        signal.title,
        signal.synopsis,
        signal.labAngle,
        signal.signalType,
        signal.entities,
        signal.authorHandle,
        signal.authorName,
        signal.pulseName,
        signal.suggestedNextStep,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [signals, query, relevance, pulse, signalType]);

  const topicPulses = pulses.filter((item) => item.feedType !== "rollup");
  const filtersActive = query !== "" || relevance !== "all" || pulse !== "all" || signalType !== "all";

  function resetFilters() {
    setQuery("");
    setRelevance("all");
    setPulse("all");
    setSignalType("all");
  }

  return (
    <section>
      <div className="grid gap-3 border border-rule bg-paper-raised p-4 md:grid-cols-4">
        <label className="block text-sm">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">Search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Keyword, author, entity"
            className="w-full border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-accent"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">Relevance</span>
          <select
            value={relevance}
            onChange={(event) => setRelevance(event.target.value)}
            className="w-full border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-accent"
          >
            <option value="all">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">Pulse</span>
          <select
            value={pulse}
            onChange={(event) => setPulse(event.target.value)}
            className="w-full border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-accent"
          >
            <option value="all">All pulses</option>
            {topicPulses.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">Signal type</span>
          <select
            value={signalType}
            onChange={(event) => setSignalType(event.target.value)}
            className="w-full border border-rule bg-paper px-3 py-2 text-sm outline-none focus:border-accent"
          >
            <option value="all">All types</option>
            {signalTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "signal" : "signals"}
        </p>
        {filtersActive ? (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm text-accent hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4">
        {filtered.length === 0 ? (
          <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
            No signals match the current filters.
          </p>
        ) : (
          filtered.map((signal) => <SignalCard key={signal.id} signal={signal} />)
        )}
      </div>
    </section>
  );
}
