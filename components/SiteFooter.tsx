import { SITE_NAME } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule py-6 text-sm text-muted">
      <p>
        {SITE_NAME} is a read-only public feed for chemistry and biology breakthroughs, bottlenecks,
        and autonomous-lab opportunities. Machine access via{" "}
        <a href="/api/v1/index.json" className="text-accent underline-offset-2 hover:underline">
          /api/v1/index.json
        </a>{" "}
        and{" "}
        <a href="/llms.txt" className="text-accent underline-offset-2 hover:underline">
          /llms.txt
        </a>
        .
      </p>
    </footer>
  );
}
