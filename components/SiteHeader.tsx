import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";

const NAV = [
  { href: "/", label: "Signals" },
  { href: "/clusters", label: "Clusters" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/api/v1/latest.json", label: "JSON" },
  { href: "/feeds/all.xml", label: "RSS" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-rule py-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Open intelligence feed
          </p>
          <Link href="/" className="mt-1 block font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            {SITE_NAME}
          </Link>
        </div>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          {NAV.map((item) =>
            item.href.startsWith("/api/") || item.href.endsWith(".txt") || item.href.endsWith(".xml") ? (
              <a key={item.href} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="hover:text-accent">
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
