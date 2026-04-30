import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Navbar />
      <div className="pt-[57px]">
        <Hero />
        <div className="pixel-divider" />
        <About />
        <div className="pixel-divider" />
        <Skills />
        <div className="pixel-divider" />
        <Projects />
        <div className="pixel-divider" />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
