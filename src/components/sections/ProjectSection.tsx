import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "../project/ProjectCard";
import { projects } from "../../data/projects";

export const ProjectSection = () => {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <Container className="py-14 md:py-24">
        <SectionHeading
          id="projects-title"
          title="Projects"
          description="A selection of work where I turn ideas and requirements into usable interfaces."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
};
