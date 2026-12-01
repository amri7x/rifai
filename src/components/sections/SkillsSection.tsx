import { skillGroups } from "../../data/skills";
import { Container } from "../layout/Container";
import { Badge } from "../ui/Badge";
import { SectionHeading } from "../ui/SectionHeading";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24"
    >
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="skills-title"
          title="Skills & Tools"
          description="A practical toolkit I use to build clear, responsive, and maintainable frontend interfaces."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {group.title}
              </h3>

              <ul
                aria-label={`${group.title} skills`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Badge>{skill}</Badge>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
