import type { HTMLAttributes } from "react";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  description?: string;
};

export function SectionHeading({
  title,
  description,
  className = "",
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl space-y-3 ${className}`.trim()}
      {...props}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-prose text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
