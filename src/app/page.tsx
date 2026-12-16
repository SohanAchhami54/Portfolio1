import About from "@/components/modules/about/about";
import Contact from "@/components/modules/contact/contact";
import Hero from "@/components/modules/hero/hero";
import Journey from "@/components/modules/journey/journey";
import Projects from "@/components/modules/projects/projects";
import Footer from "@/components/modules/site/footer";
import Navbar from "@/components/modules/site/navbar";
import ScrollProgress from "@/components/modules/site/scroll-progress";
import TechStack from "@/components/modules/tech-stack/tech-stack";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
