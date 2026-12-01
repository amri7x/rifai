import { ThemeModeControl } from "./components/ui/ThemeModeControl"
import { SiteHeader } from "./components/layout/SiteHeader";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection"

console.log(document.documentElement.dataset.theme)
console.log(document.documentElement.hasAttribute("data-theme"))

export const App = () => {
  return (
    <>
      <SiteHeader themeControl={<ThemeModeControl />} />
      <HeroSection />
      <AboutSection />
    </>
  );
}