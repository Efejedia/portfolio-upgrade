import { useScrollEffects, useKonami } from "./hooks";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { progress, scrolled } = useScrollEffects();
  useKonami();
  return (
    <>
      <div className="animated-bg">
        <div className="floating-shapes">{[1, 2, 3, 4, 5].map((n) => <div key={n} className={`shape shape-${n}`}></div>)}</div>
        <div className="grid-overlay"></div>
      </div>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Navbar scrolled={scrolled} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
