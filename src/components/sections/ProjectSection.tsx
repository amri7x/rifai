import { Link } from "react-router";
import { Container } from "../layout/Container";
import { Badge } from "../ui/Badge";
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

        <article className="mt-8 grid max-w-5xl gap-6 rounded-xl border border-border bg-surface p-5 sm:p-6 md:grid-cols-2 md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold text-foreground">MORA</h3>
              <Badge>In Development</Badge>
            </div>
            <p className="mt-3 text-sm font-semibold text-primary">
              Frontend E-commerce Application
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              MORA is a frontend e-commerce application built with React and TypeScript. Its
              current implementation loads and validates a product catalogue from DummyJSON, then
              renders it through a React Router data route.
            </p>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Implemented technologies">
              {[
                "React 19",
                "TypeScript 6",
                "React Router 8",
                "Tailwind CSS 4",
                "Zod 4",
                "DummyJSON",
              ].map((technology) => (
                <Badge key={technology}>{technology}</Badge>
              ))}
            </div>
            <Link
              to="/projects/mora"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              Learn more
            </Link>
          </div>

          <figure
            role="img"
            aria-label="MORA product catalogue screenshot placeholder"
            className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-border bg-page p-6 text-center"
          >
            <figcaption className="text-sm leading-relaxed text-muted">
              MORA product catalogue screenshot
              <br />
              needed
            </figcaption>
          </figure>
        </article>
      </Container>
    </section>
  );
};
