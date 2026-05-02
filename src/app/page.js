import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Projects from '../components/Projects';
import PromptsWidget from '../components/PromptsWidget';
import Principles from '../components/Principles';
import Experience from '../components/Experience';
import Certifications from "@/components/Certifications";
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent">
      <Navbar />
      <Hero />
      <Marquee />
      <Projects /> {/* rop the component here */}
      <PromptsWidget />
      <Principles />
      <Experience />
      <Certifications/>
      <Contact />
      <Footer />
    </main>
  );
}