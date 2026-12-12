import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Blocks, BrainCircuit, ChevronDown, Code2, LayoutTemplate, Server, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "../data/content";
import { Reveal } from "../components/Reveal";

const icons = { code: Code2, layout: LayoutTemplate, server: Server, brain: BrainCircuit, wrench: Wrench, blocks: Blocks };
const PREVIEW = 4;

function Card({ group }: { group: SkillGroup }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[group.icon];
  const shown = open ? group.skills : group.skills.slice(0, PREVIEW);
  const hidden = group.skills.length - PREVIEW;
  const panelId = `skills-${group.id}`;

  return (
    <div className="glass group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-azure/40 hover:shadow-glow">
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-azure/25 to-violet/25 text-blue-200 transition group-hover:scale-105">
          <Icon size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
          <p className="mt-0.5 text-sm text-slate-500">{group.blurb}</p>
        </div>
      </div>
      <motion.ul id={panelId} layout className="mt-5 flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {shown.map((s) => (
            <motion.li key={s} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="chip">
              {s}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="mt-4 inline-flex items-center gap-1 text-sm text-azure transition hover:text-white"
        >
          {open ? "Show less" : `Show ${hidden} more`}
          <ChevronDown size={15} className={`transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <h2 className="h2">Technical skills</h2>
        <p className="lead">The technologies I work with. Expand a card to see everything in it.</p>
      </Reveal>
      <div className="mt-12 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 0.06}><Card group={g} /></Reveal>
        ))}
      </div>
    </section>
  );
}
