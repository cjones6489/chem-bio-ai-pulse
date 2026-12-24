"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="border border-rule bg-paper-raised px-5 py-8">
      <h1 className="font-serif text-3xl">Live data unavailable</h1>
      <p className="mt-3 text-muted">
        The dashboard could not load the current pulse catalog from the database.
      </p>
      <button type="button" onClick={reset} className="mt-4 text-accent hover:underline">
        Try again
      </button>
    </div>
  );
}
