import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Reveal from "@/components/Reveal";
import About from "@/components/sections/About";
import Academic from "@/components/sections/Academic";
import Experience from "@/components/sections/Experience";
import TechStackSection from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import Certification from "@/components/sections/Certification";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Academic />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <TechStackSection />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Certification />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
