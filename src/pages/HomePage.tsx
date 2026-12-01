import { AboutSection } from "../components/sections/AboutSection";
import { HeroSection } from "../components/sections/HeroSection";
import { HowIWorkSection } from "../components/sections/HowIWorkSection";
import { LearningMindsetSection } from "../components/sections/LearningMindsetSection";
import { SkillsSection } from "../components/sections/SkillsSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <HowIWorkSection />
      <LearningMindsetSection />
    </>
  );
}
