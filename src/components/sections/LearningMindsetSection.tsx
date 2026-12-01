import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

const principles = [
  {
    title: "Practice",
    description: "Learn continuously through practice, experimentation, and building real projects.",
  },
  {
    title: "Be Human",
    description: "Be honest about skills, accept feedback, and take responsibility for the work.",
  },
  {
    title: "Make Friends",
    description: "Engage with communities, share work, exchange feedback, and build connections.",
  },
  {
    title: "Build Things",
    description: "Turn ideas into usable projects, test them, and improve them.",
  },
] as const;

export function LearningMindsetSection() {
  return (
    <section
      id="learning-mindset"
      aria-labelledby="learning-mindset-title"
      className="scroll-mt-24"
    >
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="learning-mindset-title"
          title="Learning Mindset"
          description="The principles that guide how I learn, collaborate, and improve through each project."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {principle.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {principle.description}
              </p>
            </article>
          ))}
        </div>

        <aside className="mt-6 max-w-3xl rounded-xl border border-border bg-surface p-5 sm:p-6">
          <p className="text-base leading-relaxed text-muted">
            <span className="font-semibold text-foreground">AI supports development; </span>
            it is not a replacement for understanding, critical thinking, or responsibility.
          </p>
        </aside>
      </Container>
    </section>
  );  
}
