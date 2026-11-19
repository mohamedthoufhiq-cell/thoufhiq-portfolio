import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StatsStrip } from "./components/StatsStrip";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Hackathons } from "./components/Hackathons";
import { Certifications } from "./components/Certifications";
import { TrainingSection } from "./components/Training";
import { GithubSection } from "./components/GithubSection";
import { ResumeSection } from "./components/ResumeSection";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F3EF] selection:bg-[#D4AF37] selection:text-[#080808]">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <StatsStrip />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Hackathons />
        <Certifications />
        <TrainingSection />
        <GithubSection />
        <ResumeSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
