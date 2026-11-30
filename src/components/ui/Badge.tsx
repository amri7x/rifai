
import type { HTMLAttributes, ReactNode } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

export function Badge({
  children,
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center whitespace-nowrap",
        "rounded-full px-3 py-1",
        "text-xs font-semibold leading-5",
        "bg-badge text-badge-foreground",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
