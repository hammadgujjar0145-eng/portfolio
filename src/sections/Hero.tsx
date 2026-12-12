import { Suspense, lazy } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Download, FolderGit2, MessageCircle } from "lucide-react";
import { profile } from "../data/content";
import { SocialLinks } from "../components/SocialLinks";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { useCanRender3D } from "../hooks/useCanRender3D";

const HeroScene = lazy(() => import("../three/HeroScene"));

function Fallback() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const can3D = useCanRender3D();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const photoX = useTransform(sx, (v) => v * 14);
  const photoY = useTransform(sy, (v) => v * 14);
  const panelX = useTransform(sx, (v) => v * -26);
  const panelY = useTransform(sy, (v) => v * -26);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-azure/15 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet/20 blur-[140px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold tracking-[0.18em] text-azure"
          >
            {profile.greeting}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl xl:text-[4.4rem]"
          >
            {profile.headline}
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn-primary"><FolderGit2 size={16} aria-hidden="true" />Explore My Projects</a>
            <a href="#contact" className="btn-ghost"><MessageCircle size={16} aria-hidden="true" />Let's Connect</a>
            {profile.cv && (
              <a href={profile.cv} download className="btn-ghost"><Download size={16} aria-hidden="true" />Download CV</a>
            )}
          </motion.div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        {/* Portrait */}
        <div onPointerMove={onMove} className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5]">
            {can3D ? (
              <ErrorBoundary fallback={<Fallback />}>
                <Suspense fallback={<Fallback />}>
                  <div className="absolute -inset-[22%]"><HeroScene /></div>
                </Suspense>
              </ErrorBoundary>
            ) : (
              <Fallback />
            )}

            <motion.div style={{ x: photoX, y: photoY }} className="absolute inset-0">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-azure/60 via-transparent to-violet/60 p-px">
                <div className="glass h-full w-full overflow-hidden rounded-[calc(2rem-1px)] p-2.5">
                  <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                    <img
                      src={profile.photo}
                      alt={profile.photoAlt}
                      width={900}
                      height={900}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: panelX, y: panelY }}
              className="glass absolute -bottom-5 -left-4 hidden rounded-2xl px-4 py-3 shadow-glow sm:block"
            >
              <p className="font-display text-sm font-bold text-white">Software Developer</p>
              <p className="text-xs text-slate-400">Web &middot; AI &middot; Problem solving</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
