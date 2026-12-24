import Link from "next/link";

export default function NotFound() {
  return (
    <div className="border border-rule bg-paper-raised px-5 py-8">
      <h1 className="font-serif text-3xl">Page not found</h1>
      <p className="mt-3 text-muted">That pulse or route is not in the current catalog.</p>
      <Link href="/" className="mt-4 inline-block text-accent hover:underline">
        Return to the signals feed
      </Link>
    </div>
  );
}
