import { Link } from "react-router";
import { Badge } from "../ui/Badge";
import type { Project } from "../../data/projects";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <figure
        aria-label={`${project.previewLabel} screenshot placeholder`}
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden border-b border-border bg-page p-5"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary-hover via-page to-page"
        />
        <div
          aria-hidden="true"
          className="relative flex h-[78%] w-[78%] flex-col gap-3 rounded-lg border border-border bg-surface p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary/40" />
            <span className="size-2 rounded-full bg-primary/30" />
            <span className="size-2 rounded-full bg-primary/20" />
            <span className="ml-auto h-2 w-1/3 rounded-full bg-badge" />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_1fr] gap-2">
            <div className="rounded-md bg-badge" />
            <div className="flex flex-col gap-2">
              <span className="h-2 w-full rounded-full bg-badge" />
              <span className="h-2 w-4/5 rounded-full bg-badge" />
              <span className="mt-auto h-8 rounded-md bg-secondary-hover" />
            </div>
          </div>
        </div>
        <figcaption className="absolute bottom-3 left-3 rounded-md bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-muted shadow-sm">
          {project.previewLabel}
        </figcaption>
      </figure>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex min-h-14 items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-6 text-foreground">
            {project.name}
          </h3>
          <Badge className="shrink-0">{project.status}</Badge>
        </div>

        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">
          {project.category}
        </p>

        <p className="mt-3 min-h-[4.5rem] overflow-hidden text-sm leading-6 text-muted">
          {project.description}
        </p>

        <div
          className="mt-4 flex min-h-14 flex-wrap content-start gap-2"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((technology) => (
            <Badge key={technology}>{technology}</Badge>
          ))}
        </div>

        <div className="mt-auto pt-5">
          {project.href ? (
            <Link
              to={project.href}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-primary px-4 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              Learn more
            </Link>
          ) : (
            <button
              type="button"
              disabled
              aria-label={`${project.name}: detail page not available yet`}
              className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-lg border border-border bg-page px-4 py-3 text-sm font-semibold text-muted opacity-70"
            >
              Learn more
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
