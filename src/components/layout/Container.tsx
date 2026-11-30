import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

const containerClasses =
  "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export function Container({
  children,
  className = "",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`${containerClasses} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
