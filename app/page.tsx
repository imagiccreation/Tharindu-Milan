
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Qualifications from "@/components/Qualifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Research />
      <About />
      <Experience />
      <Contact />
    </main>
  );
}
