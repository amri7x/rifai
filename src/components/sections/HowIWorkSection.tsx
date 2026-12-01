import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

const workSteps = [
  {
    title: "Understand",
    description: "I clarify the goal, audience, and requirements before beginning implementation.",
  },
  {
    title: "Plan",
    description: "I break the work into focused tasks and choose a practical path forward.",
  },
  {
    title: "Execute",
    description: "I build responsive, accessible interfaces in small, testable increments.",
  },
  {
    title: "Review",
    description: "I check the result against the requirements, refine details, and learn from feedback.",
  },
] as const;

export function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-title"
      className="scroll-mt-24"
    >
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="how-i-work-title"
          title="How I Work"
          description="A simple process that keeps each project focused, transparent, and open to improvement."
        />

        <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {workSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <span className="text-sm font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
