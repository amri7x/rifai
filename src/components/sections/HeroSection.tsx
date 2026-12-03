import { Link } from "react-router";
import { Container } from "../layout/Container";
import { contactLinks } from "../../data/contactLinks";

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

const socialLinkClasses = [
  "inline-flex size-11 items-center justify-center",
  "rounded-lg border border-border text-muted",
  "transition-colors duration-150",
  "hover:border-primary hover:bg-secondary-hover hover:text-primary",
  "focus-visible:outline-none focus-visible:ring-2",
  "focus-visible:ring-focus-ring focus-visible:ring-offset-2",
  "motion-reduce:transition-none",
].join(" ");

export const HeroSection = () => {
  return (
    <section id="home" aria-labelledby="hero-title" className="scroll-mt-24">
      <Container className="py-14 md:py-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            Frontend Developer
          </p>

          <h1
            id="hero-title"
            className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl"
          >
            Build responsive web interfaces and solve problems step by step
          </h1>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
            Focus on building web interfaces using React and
            TypeScript. Breaking down requirements into manageable tasks, testing each
            change, and continuously improving through feedback.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/#projects" className={primaryLinkClasses}>
              View Projects
            </Link>

            <div className="flex items-center gap-2" aria-label="Social and contact links">
              {contactLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  target={link.isExternal ? "_blank" : undefined}
                  rel={link.isExternal ? "noreferrer" : undefined}
                  className={socialLinkClasses}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
