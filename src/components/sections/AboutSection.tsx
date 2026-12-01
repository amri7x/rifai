
import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

export const AboutSection = () => {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="scroll-mt-24"
    >
      <Container className="py-14 md:py-24">
        <SectionHeading
          title="About Me"
          description="My journey into frontend development is built around practice, curiosity, and continuous improvement."
        />

        <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I&apos;m a self-directed learner focused on frontend
            development. I build my skills through structured
            study, documentation, and hands-on projects, turning
            what I learn into working interfaces.
          </p>

          <p>
            My current work involves React, TypeScript,
            JavaScript, and Tailwind CSS. I enjoy translating
            requirements into clear, responsive interfaces and
            breaking larger problems into smaller steps that
            can be implemented and tested.
          </p>

          <p>
            I use AI as a supporting tool for exploring
            documentation, understanding syntax, and reviewing
            ideas. I remain responsible for understanding the
            code, verifying the results, and making technical
            decisions.
          </p>
        </div>
      </Container>
    </section>
  );
}
