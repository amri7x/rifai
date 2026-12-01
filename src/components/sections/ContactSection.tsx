import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

export const ContactSection = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="contact-title"
          title="Contact"
          description="I&apos;m open to conversations about frontend development, learning, and building useful web experiences."
        />
      </Container>
    </section>
  );
};
