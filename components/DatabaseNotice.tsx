import { isDatabaseConfigured } from "@/lib/db";

export function DatabaseNotice() {
  if (isDatabaseConfigured()) {
    return null;
  }

  return (
    <div className="mb-6 border border-rule bg-paper-raised px-4 py-3 text-sm text-muted">
      Live data is unavailable because <span className="font-mono">DATABASE_URL</span> is not
      configured. The site still builds and serves empty catalogs until the Neon connection string
      is set.
    </div>
  );
}
