import { getDatabaseHealth } from "@/lib/db";

export async function DatabaseNotice() {
  const health = await getDatabaseHealth();

  if (health === "ok") {
    return null;
  }

  if (health === "error") {
    return (
      <div className="mb-6 border border-rule bg-paper-raised px-4 py-3 text-sm text-muted">
        Live data could not be loaded from the database. The connection string is set, but the query
        failed. Check Neon availability and try again.
      </div>
    );
  }

  return (
    <div className="mb-6 border border-rule bg-paper-raised px-4 py-3 text-sm text-muted">
      Live data is unavailable because <span className="font-mono">DATABASE_URL</span> is not
      configured. The site still builds and serves empty catalogs until the Neon connection string
      is set.
    </div>
  );
}
