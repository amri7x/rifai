import { ThemeModeControl } from "./components/ui/ThemeModeControl"
import { Container } from "./components/layout/Container";
import { Button } from "./components/ui/Button";
import { Badge } from "./components/ui/Badge";
import { SectionHeading } from "./components/ui/SectionHeading";
import { SiteHeader } from "./components/layout/SiteHeader";
import { HeroSection } from "./components/sections/HeroSection";

console.log(document.documentElement.dataset.theme)
console.log(document.documentElement.hasAttribute("data-theme"))

export const App = () => {
  return (
    <>
    <SiteHeader themeControl={<ThemeModeControl />} />
    <HeroSection />
    <main className="min-h-screen bg-page text-foreground">

      <section
        id="home"
        className="scroll-mt-24"
        >
          <Container className="py-8">
            <Badge>In Development</Badge>
            <SectionHeading
              id="about-heading"
              title="About Me"
              description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
            />

            <SectionHeading
              title="Skills & Tools"
              description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
              />
          </Container>
      </section>


      <section
        id="project"
        className="scroll-mt-24"
      >
        <Container>
          <div className="flex flex-wrap gap-4 p-8">
            <Button onClick={() => console.log("Primary clicked")}>
              Primary
            </Button>

            <Button 
              onClick={() => console.log("Secondary clicked")}
              variant="secondary"
            >
              Secondary
            </Button>

            <Button disabled
              onClick={() => console.log("Secondary clicked")}
            >
              Primary Disabled
            </Button>

            <Button variant="secondary" disabled
              onClick={() => console.log("Secondary clicked")}
            >
              Secondary Disabled
            </Button>
          </div>

          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
        </Container>
      </section>

      <section
        id="contact"
        className="scroll-mt-24"
      >
        <Container>
          <div className="flex flex-wrap gap-4 p-8">
            <Button onClick={() => console.log("Primary clicked")}>
              Primary
            </Button>

            <Button 
              onClick={() => console.log("Secondary clicked")}
              variant="secondary"
            >
              Secondary
            </Button>

            <Button disabled
              onClick={() => console.log("Secondary clicked")}
            >
              Primary Disabled
            </Button>

            <Button variant="secondary" disabled
              onClick={() => console.log("Secondary clicked")}
            >
              Secondary Disabled
            </Button>
          </div>

          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
          <SectionHeading
                title="Skills & Tools"
                description="My journey into frontend development and how I approach solving problems. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                />
        </Container>
      </section>

    </main>
    </>
  );
}