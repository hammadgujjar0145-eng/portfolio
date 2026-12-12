import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden="true" className="absolute h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[130px]" />
      <div className="relative">
        <p className="font-display text-8xl font-extrabold text-white sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">The link may be broken or the page may have moved. Head back to the portfolio.</p>
        <a href="/" className="btn-primary mt-8"><ArrowLeft size={16} aria-hidden="true" />Back to home</a>
      </div>
    </main>
  );
}
