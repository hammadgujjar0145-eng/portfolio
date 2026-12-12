import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "../data/content";
import { ProjectPreview } from "./ProjectPreview";
import { StatusBadge } from "./StatusBadge";

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [onClose]);

  const { links } = project;
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 shadow-glow sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="glass absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full"
        >
          <X size={18} />
        </button>
        <div className="aspect-[16/8] w-full overflow-hidden border-b border-white/10">
          <ProjectPreview kind={project.preview} />
        </div>
        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-3">
            <StatusBadge status={project.status} label={project.statusLabel} />
            <h3 id="project-title" className="font-display text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
            <p className="leading-relaxed text-slate-400">{project.overview}</p>
          </div>
          <div>
            <h4 className="mb-2 font-display text-sm font-semibold text-white">Features</h4>
            <ul className="space-y-1.5 text-sm text-slate-300">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-azure" />{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 font-display text-sm font-semibold text-white">Technologies</h4>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
          {(links.project || links.github || links.demo) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {links.project && <a className="btn-primary" href={links.project} target="_blank" rel="noopener noreferrer">View project</a>}
              {links.github && <a className="btn-ghost" href={links.github} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>}
              {links.demo && <a className="btn-ghost" href={links.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Live demo</a>}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
