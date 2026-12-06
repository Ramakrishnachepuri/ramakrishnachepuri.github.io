import type { Status } from "@/content/projects";

export default function StatusBadge({ status }: { status: Status }) {
  const style =
    status === "Completed"
      ? "border-ink/15 text-ink"
      : status === "In development"
        ? "border-accent/40 text-accent"
        : "border-accent/30 bg-accent-soft text-accent";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] ${style}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${status === "Completed" ? "bg-ink" : "bg-accent"}`} />
      {status}
    </span>
  );
}
