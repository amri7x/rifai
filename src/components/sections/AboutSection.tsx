import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";

export type AboutSectionProps = {
  profileImage?: string;
};

export const AboutSection = ({ profileImage }: AboutSectionProps) => {
  return (
    <section id="about" aria-label="About Me" className="scroll-mt-24">
      <Container className="py-14 md:py-24">
        <SectionHeading
          title="About Me"
          description=""
        />

        <div className="flow-root mt-6 max-w-full text-base leading-relaxed text-muted sm:text-lg">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Portrait of Rifai"
              className="mx-auto mb-6 size-40 rounded-2xl border border-border object-cover lg:float-left lg:mb-4 lg:ml-0 lg:mr-8 lg:size-52"
            />
          ) : (
            <div
              role="img"
              aria-label="Profile photo of Rifai coming soon"
              className="mx-auto mb-6 flex size-40 items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-center lg:float-left lg:mb-4 lg:ml-0 lg:mr-8 lg:size-52"
            >
              <span className="text-sm text-muted">
                Profile photo
                <br />
                coming soon
              </span>
            </div>
          )}
          <div className="text-justify">
            <p>
              Hi, I'am Muhammad Rifai. My journey into frontend development is built around practice, curiosity, and continuous improvement.
              I&apos;m a self-directed learner focused on frontend development. I build my skills
              through structured study, documentation, and hands-on projects, turning what I learn
              into working interfaces.
            </p>

            <p className="mt-5">
              My current work involves React, TypeScript, JavaScript, and Tailwind CSS. I enjoy
              translating requirements into clear, responsive interfaces and breaking larger
              problems into smaller steps that can be implemented and tested.
            </p>

            <p className="mt-5">
              I use AI as a supporting tool for exploring documentation, understanding syntax, and
              reviewing ideas. I remain responsible for understanding the code, verifying the
              results, and making technical decisions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
