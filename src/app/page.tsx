import { MotionProvider } from "@/components/MotionProvider";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SectionDivider } from "@/components/SectionDivider";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <MotionProvider>
      <div className="bg-cyber-grid relative min-h-screen overflow-x-hidden bg-[#070816]">
        <StarfieldBackground />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <SectionDivider variant="cyan" />
          <AboutSection />
          <SectionDivider variant="blue" />
          <SkillsSection />
          <SectionDivider variant="cyan" />
          <ProjectsSection />
          <SectionDivider variant="blue" />
          <ExperienceSection />
          <SectionDivider variant="cyan" />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
