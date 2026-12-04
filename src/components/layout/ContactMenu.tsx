import { useEffect, useId, useRef, useState } from "react";
import { contactLinks } from "../../data/contactLinks";

export type ContactMenuProps = {
  mobile?: boolean;
  onSelect?: () => void;
};

export const ContactMenu = ({
  mobile = false,
  onSelect,
}: ContactMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleSelect = () => {
    setIsOpen(false);
    onSelect?.();
  };

  return (
    <div
      ref={containerRef}
      className={mobile ? "relative flex w-full" : "relative inline-flex"}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label="Contact links"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((previous) => !previous)}
        className={[
          "relative inline-flex min-h-10 items-center rounded-md py-2 text-sm",
          "text-muted transition-colors duration-150",
          "hover:bg-secondary-hover hover:text-primary",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-focus-ring focus-visible:ring-offset-2",
          "motion-reduce:transition-none",
          mobile ? "w-full justify-start px-3" : "px-3",
        ].join(" ")}
      >
        Contact
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="group"
          aria-label="Contact links"
          className={[
            "absolute top-full z-50 mt-2 rounded-xl border",
            "border-border bg-surface p-1.5 shadow-lg",
            mobile
              ? "left-0 w-[min(18rem,calc(100vw-2rem))] min-w-0 max-w-[calc(100vw-2rem)]"
              : "right-0 min-w-56",
          ].join(" ")}
        >
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.isExternal ? "_blank" : undefined}
              rel={link.isExternal ? "noreferrer" : undefined}
              onClick={handleSelect}
              className="
                flex min-h-11 items-center gap-3 rounded-lg px-3 py-2
                text-sm text-foreground transition-colors duration-150
                hover:bg-secondary-hover hover:text-primary
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-focus-ring motion-reduce:transition-none
              "
            >
              <span className="shrink-0 text-muted">{link.icon}</span>
              <span className="flex min-w-0 flex-col">
                <span className="font-medium">{link.label}</span>
                <span className="truncate text-xs text-muted">{link.description}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
