import { DatabaseNotice } from "@/components/DatabaseNotice";
import { xProfileUrl } from "@/lib/format";
import { getPulses, getWatchlist } from "@/lib/queries";
import type { WatchlistAccount } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Watchlist",
};

export default async function WatchlistPage() {
  const [accounts, pulses] = await Promise.all([getWatchlist(), getPulses()]);
  const topicPulses = pulses.filter((pulse) => pulse.feedType !== "rollup");
  const grouped = topicPulses.map((pulse) => ({
    key: `topic:${pulse.slug}`,
    name: pulse.name,
    accounts: accounts.filter((account) => account.pulseSlug === pulse.slug),
  }));
  const assigned = new Set(topicPulses.map((pulse) => pulse.slug));
  const unmatched = accounts.filter((account) => !account.pulseSlug || !assigned.has(account.pulseSlug));

  if (unmatched.length > 0) {
    grouped.push({
      key: "fallback:unassigned",
      name: "Unassigned",
      accounts: unmatched,
    });
  }

  return (
    <div className="space-y-6">
      <DatabaseNotice />
      <header className="border-b border-rule pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Watchlist</p>
        <h1 className="mt-2 font-serif text-4xl">Tracked X accounts</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
          Directory of accounts monitored for each topic pulse, with role notes and priority tier.
        </p>
      </header>

      {accounts.length === 0 ? (
        <p className="border border-rule bg-paper-raised px-4 py-6 text-sm text-muted">
          No active watchlist accounts are available.
        </p>
      ) : (
        grouped.map((group) => (
          <WatchlistGroup key={group.key} name={group.name} accounts={group.accounts} />
        ))
      )}
    </div>
  );
}

function WatchlistGroup({ name, accounts }: { name: string; accounts: WatchlistAccount[] }) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-2xl">{name}</h2>
      {accounts.length === 0 ? (
        <p className="text-sm text-muted">No accounts in this pulse.</p>
      ) : (
        <div className="divide-y divide-rule border border-rule bg-paper-raised">
          {accounts.map((account) => (
            <div key={account.id} className="grid gap-2 px-4 py-4 md:grid-cols-[minmax(0,1fr)_8rem]">
              <div>
                <a
                  href={xProfileUrl(account.handle)}
                  className="font-medium text-accent hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {account.displayName ?? account.handle}
                </a>
                <p className="font-mono text-xs text-muted">@{account.handle.replace(/^@/, "")}</p>
                {account.roleSummary ? <p className="mt-2 text-sm leading-6 text-ink">{account.roleSummary}</p> : null}
              </div>
              <p className="font-mono text-xs uppercase tracking-wide text-muted md:text-right">
                {account.priorityTier ?? "Unranked"}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
