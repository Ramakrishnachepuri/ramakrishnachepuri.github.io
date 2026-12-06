import type { Status } from "@/content/projects";

export const statusLegend: { status: Status; text: string }[] = [
  { status: "Completed", text: "Finished, tested and published as a public repository or dashboard." },
  { status: "Ongoing experiment", text: "It works and has tests. I am still evaluating parts of it." },
  { status: "Proposed concept", text: "A product idea I wrote around my own prototype. It is not a shipped product." },
];

export default function StatusBadge({ status }: { status: Status }) {
  const style =
    status === "Completed"
      ? "border-ink/15 text-ink"
      : status === "Ongoing experiment"
        ? "border-accent/40 text-accent"
        : "border-accent/30 bg-accent-soft text-accent";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[13px] font-medium leading-5 ${style}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${status === "Completed" ? "bg-ink" : status === "Ongoing experiment" ? "border border-accent bg-transparent" : "bg-accent"}`} />
      {status}
    </span>
  );
}
