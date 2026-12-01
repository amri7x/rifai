import { Link } from "react-router";
import { Container } from "../components/layout/Container";

export function MoraProjectPage() {
  return (
    <Container className="py-14 md:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Project
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Mora
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
          A project case study is coming soon.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
