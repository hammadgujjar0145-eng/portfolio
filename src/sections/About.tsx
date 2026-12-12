import { about, education } from "../data/content";
import { Reveal } from "../components/Reveal";

export function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="h2">{about.title}</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="mt-8 text-sm text-slate-500">
            {education.degree}, {education.school} &middot; {education.years}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-4">
            {about.focus.map((f) => (
              <li key={f.label} className="glass rounded-2xl p-5 transition hover:border-white/25">
                <p className="font-display text-lg font-semibold text-white">{f.label}</p>
                <p className="mt-1 text-sm text-slate-400">{f.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
