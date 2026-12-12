import { journey } from "../data/content";
import { Reveal } from "../components/Reveal";

export function Journey() {
  return (
    <section id="journey" className="section">
      <Reveal>
        <h2 className="h2">Development Journey</h2>
        <p className="lead">The work and practice that shape how I build.</p>
      </Reveal>
      <ol className="relative mt-12 space-y-8 border-l border-white/10 pl-8">
        {journey.map((j, i) => (
          <li key={j.title} className="relative">
            <span aria-hidden="true" className="absolute -left-[2.45rem] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-azure to-violet ring-4 ring-ink" />
            <Reveal delay={i * 0.03}>
              <div className="glass rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{j.title}</h3>
                  <span className="text-xs text-slate-500">{j.period}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{j.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
