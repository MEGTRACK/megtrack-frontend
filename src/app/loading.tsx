import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 px-4 py-20 text-center">
      <Loader2 className="h-9 w-9 animate-spin text-[var(--red)]" />
      <p className="text-sm font-medium text-[var(--muted)]">Loading…</p>
    </div>
  );
}
