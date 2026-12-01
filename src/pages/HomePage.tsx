import { AboutSection } from "../components/sections/AboutSection";
import { ContactSection } from "../components/sections/ContactSection";
import { HeroSection } from "../components/sections/HeroSection";
import { HowIWorkSection } from "../components/sections/HowIWorkSection";
import { LearningMindsetSection } from "../components/sections/LearningMindsetSection";
import { ProjectSection } from "../components/sections/ProjectSection";
import { SkillsSection } from "../components/sections/SkillsSection";

export const HomePage = () => {
  return (
    <div className="">
      <HeroSection />
      <ProjectSection />
      <AboutSection />
      <SkillsSection />
      <HowIWorkSection />
      <LearningMindsetSection />
      <ContactSection />
    </div>
  );
};
