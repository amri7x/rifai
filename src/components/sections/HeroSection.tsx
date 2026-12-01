import { Container } from "../layout/Container";
import { Link } from "react-router";

export type HeroSectionProps = {
  profileImage?: string;
};

const primaryLinkClasses = [
  "inline-flex min-h-11 items-center justify-center",
  "rounded-lg px-5 py-3 text-sm font-semibold",
  "bg-primary text-primary-foreground",
  "transition-colors duration-150",
  "hover:bg-primary-hover active:bg-primary-active",
  "focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-focus-ring",
  "focus-visible:ring-offset-2",
  "motion-reduce:transition-none",
].join(" ");

const secondaryLinkClasses = [
  "inline-flex min-h-11 items-center justify-center",
  "rounded-lg border border-primary px-5 py-3",
  "text-sm font-semibold text-primary",
  "transition-colors duration-150",
  "hover:bg-secondary-hover active:bg-secondary-active",
  "focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-focus-ring",
  "focus-visible:ring-offset-2",
  "motion-reduce:transition-none",
].join(" ");

export const HeroSection = ({
  profileImage,
}: HeroSectionProps) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-24"
    >
      <Container className="py-14 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-5 md:gap-8">

          {/* Introduction */}
          <div className="md:col-span-3">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Frontend Developer
            </p>

            <h1
              id="hero-title"
              className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl"
            >
              I build responsive web interfaces and solve problems step by step.
            </h1>

            <p className="mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
              Hi, I&apos;m Muhammad Rifai. I focus on building web
              interfaces using React and TypeScript. I enjoy
              breaking down requirements into manageable tasks,
              testing each change, and continuously improving
              through feedback.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/#projects"
                className={primaryLinkClasses}
              >
                View Projects
              </Link>

              <Link
                to="/#contact"
                className={secondaryLinkClasses}
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Supporting Visual */}
          <div className="flex justify-center md:col-span-2 md:justify-center">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Portrait of Rifai"
                className="size-40 rounded-2xl border border-border object-cover"
              />
            ) : (
              <div className="flex size-40 items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-center">
                <span className="text-sm text-muted">
                  Profile photo
                  <br />
                  coming soon
                </span>
              </div>
            )}
          </div>

        </div>
      </Container>
    </section>
  );
};
