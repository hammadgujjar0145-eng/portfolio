import { Navbar } from "./components/Navbar";
import { Cursor } from "./components/Cursor";
import { BackToTop } from "./components/BackToTop";
import { Footer } from "./components/Footer";
import { NotFound } from "./components/NotFound";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Signature } from "./sections/Signature";
import { Journey } from "./sections/Journey";
import { Contact } from "./sections/Contact";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path !== "" && path !== "/index.html") return <NotFound />;

  return (
    <>
      <a href="#main" className="sr-only z-[200] rounded-lg bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar />
      <Cursor />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Signature />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
