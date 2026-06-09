import { cn } from "@/lib/utils";
export function StatusBadge({ status }: { status: string }) {
  const positive = ["APPROVED", "VERIFIED"];
  const negative = ["REJECTED"];
  const color = positive.includes(status)
    ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
    : negative.includes(status)
      ? "border-rose-400/40 bg-rose-400/10 text-rose-200"
      : "border-amber-400/40 bg-amber-400/10 text-amber-200";

  return <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold", color)}>{status}</span>;
}
