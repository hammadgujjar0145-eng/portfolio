import { links, profile } from "../data/content";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-lg font-bold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500">
            Built with React, TypeScript and Three.js. Reach me at{" "}
            <a className="text-slate-300 underline-offset-4 hover:underline" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </p>
        </div>
        <SocialLinks withInstagram />
      </div>
      <p className="pb-8 text-center text-xs text-slate-600">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
