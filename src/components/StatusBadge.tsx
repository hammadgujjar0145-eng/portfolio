import type { ProjectStatus } from "../data/content";

const tone: Record<ProjectStatus, string> = {
  completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  "in-development": "border-azure/40 bg-azure/10 text-blue-200",
  concept: "border-violet/40 bg-violet/10 text-violet-200",
  portfolio: "border-cyan-300/30 bg-cyan-300/10 text-cyan-100",
  placeholder: "border-white/15 bg-white/5 text-slate-300",
};

export function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tone[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}
