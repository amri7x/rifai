import { Link } from "react-router";
import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

export const ProjectSection = () => {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="projects-title"
          title="Projects"
          description="A selection of work where I turn ideas and requirements into usable interfaces."
        />

        <article className="mt-8 max-w-3xl rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground">Mora</h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            A project case study that will document the process, decisions, and outcome.
          </p>
          <Link
            to="/projects/mora"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Learn more
          </Link>
        </article>
      </Container>
    </section>
  );
};
