export function RelevanceBadge({ relevance }: { relevance: string | null }) {
  const label = relevance ?? "Unrated";
  const tone =
    relevance === "High"
      ? "border-[#8b2e22] text-[#8b2e22]"
      : relevance === "Medium"
        ? "border-[#8a5a12] text-[#8a5a12]"
        : "border-[#3f4b57] text-[#3f4b57]";

  return (
    <span className={`inline-flex border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide ${tone}`}>
      {label}
    </span>
  );
}
