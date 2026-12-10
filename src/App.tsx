import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { About } from './sections/About';
import { Capabilities } from './sections/Capabilities';
import { CaseStudies } from './sections/CaseStudies';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Workflow } from './sections/Workflow';

export function App() {
  useRevealOnScroll();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <CaseStudies />
        <Workflow />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
