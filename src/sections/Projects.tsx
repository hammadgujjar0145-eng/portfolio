import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "../data/content";
import { Reveal } from "../components/Reveal";
import { ProjectPreview } from "../components/ProjectPreview";
import { ProjectModal } from "../components/ProjectModal";
import { StatusBadge } from "../components/StatusBadge";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "AI", "Web", "Productivity"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="section">
      <Reveal>
        <h2 className="h2">Projects</h2>
        <p className="lead">Each card shows its real status. Concepts and works in progress are labeled as such.</p>
      </Reveal>

      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              filter === f ? "border-transparent bg-gradient-to-r from-[#3b74f0] to-[#7c5cf5] text-white" : "border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="glass group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-azure/40 hover:shadow-glow"
            >
              <div className="aspect-[16/9] overflow-hidden border-b border-white/[0.07]">
                <div className="h-full w-full transition duration-500 group-hover:scale-[1.04]"><ProjectPreview kind={p.preview} /></div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <StatusBadge status={p.status} label={p.statusLabel} />
                <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{p.summary}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 4).map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                  <button type="button" onClick={() => setSelected(p)} className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-azure">
                    View details <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  {p.links.github && <a href={p.links.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="text-slate-400 hover:text-white"><Github size={17} /></a>}
                  {p.links.demo && <a href={p.links.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="text-slate-400 hover:text-white"><ExternalLink size={17} /></a>}
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
