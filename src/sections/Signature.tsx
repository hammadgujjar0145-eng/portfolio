import { Camera, FileText, Languages, MessageSquare, Mic, Search, Volume2 } from "lucide-react";
import { signature } from "../data/content";
import { Reveal } from "../components/Reveal";
import { StatusBadge } from "../components/StatusBadge";

const featureIcons = [Mic, Volume2, Languages, MessageSquare, Camera, FileText, Search];

function Mockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl" role="img" aria-label="Illustrative mockup of the Lexora concept, not a working product">
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-violet/20 blur-[90px]" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-glow" aria-hidden="true">
        <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-xs text-slate-500">{signature.name}</span>
        </div>
        <div className="grid grid-cols-[3.2rem_1fr]">
          <div className="flex flex-col items-center gap-4 border-r border-white/[0.07] py-5 text-slate-500">
            <MessageSquare size={17} className="text-azure" />
            <Languages size={17} />
            <Camera size={17} />
            <FileText size={17} />
          </div>
          <div className="space-y-3 p-5">
            <div className="max-w-[78%] rounded-2xl rounded-tl-md bg-white/[0.07] px-4 py-2.5 text-sm text-slate-300">Hola, ¿puedes ayudarme a practicar inglés?</div>
            <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-md bg-gradient-to-r from-[#3b74f0] to-[#7c5cf5] px-4 py-2.5 text-sm text-white">Of course. Let's start with greetings.</div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-400">
              <Languages size={14} className="text-violet" /> Spanish → English
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] p-2 pl-4">
              <div className="flex h-6 flex-1 items-center gap-[3px]">
                {[6, 14, 9, 18, 11, 20, 8, 15, 10, 17, 7, 13, 9, 16, 6, 12].map((h, i) => (
                  <span key={i} className="w-[3px] rounded-full bg-azure/70" style={{ height: h }} />
                ))}
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#3b74f0] to-[#7c5cf5] text-white"><Mic size={16} /></span>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="float-a glass absolute -right-3 -top-6 hidden w-44 rounded-2xl p-3 shadow-glow sm:block">
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-300"><Camera size={13} className="text-azure" />Scan text</div>
        <div className="space-y-1.5"><div className="h-1.5 w-full rounded bg-white/20" /><div className="h-1.5 w-4/5 rounded bg-white/20" /><div className="h-1.5 w-3/5 rounded bg-azure/60" /></div>
      </div>
      <div aria-hidden="true" className="float-b glass absolute -bottom-6 -left-4 hidden w-48 rounded-2xl p-3 shadow-glow sm:block">
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-300"><FileText size={13} className="text-violet" />Document summary</div>
        <div className="space-y-1.5"><div className="h-1.5 w-full rounded bg-white/20" /><div className="h-1.5 w-11/12 rounded bg-white/20" /><div className="h-1.5 w-2/3 rounded bg-violet/60" /></div>
      </div>
    </div>
  );
}

export function Signature() {
  return (
    <section id="lexora" className="section">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-6 sm:p-12">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <StatusBadge status="in-development" label={signature.statusLabel} />
            <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">{signature.name}</h2>
            <p className="mt-2 font-display text-lg text-blue-200 sm:text-xl">{signature.tagline}</p>
            <p className="mt-5 max-w-lg leading-relaxed text-slate-400">{signature.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {signature.stack.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </Reveal>
          <Mockup />
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {signature.features.map((f, i) => {
            const Icon = featureIcons[i % featureIcons.length];
            return (
              <li key={f.title} className="glass rounded-2xl p-5 transition hover:border-white/25">
                <Icon size={18} className="text-azure" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
