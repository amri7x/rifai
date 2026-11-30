
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeProvider";

type ThemePreference = "system" | "light" | "dark";

const themeOptions: {
  value: ThemePreference;
  label: string;
}[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export const ThemeModeControl = () => {
  const { theme, setThemePreference } = useTheme();

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside.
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
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [isOpen]);

  // Close dropdown and restore focus with Escape.
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleThemeSelect = (value: ThemePreference) => {
    setThemePreference(value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className="relative inline-flex"
      onKeyDown={handleKeyDown}
    >
      {/* Icon Trigger */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Theme preference"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="theme-mode-menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          inline-flex size-10 items-center justify-center
          rounded-lg text-foreground
          transition-colors duration-150
          hover:bg-secondary-hover
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-focus-ring
          focus-visible:ring-offset-2
          motion-reduce:transition-none
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Crescent Moon */}
          <path d="M18.6 15.8A7.5 7.5 0 0 1 8.2 5.4a7.5 7.5 0 1 0 10.4 10.4Z" />

          {/* Sun (shifted +1.5 on X, -1.2 on Y) */}
          <circle cx="17" cy="8.3" r="2.1" />

          <path
            d="
              M17 2.8v1.1
              M17 12.7v1.1
              M11.5 8.3h1.1
              M21.4 8.3h1.1
              M13.1 4.4l0.8 0.8
              M20.1 11.4l0.8 0.8
              M13.1 12.2l0.8-0.8
              M20.1 5.2l0.8-0.8
            "
          />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          id="theme-mode-menu"
          role="group"
          aria-label="Choose theme preference"
          className="
            absolute right-0 top-full z-50 mt-2
            min-w-40 rounded-xl border border-border
            bg-surface p-1.5 shadow-lg
          "
        >
          {themeOptions.map((option) => {
            const isSelected = theme === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleThemeSelect(option.value)}
                className={`
                  flex min-h-10 w-full items-center
                  justify-between gap-4 rounded-lg
                  px-3 py-2 text-sm
                  transition-colors duration-150
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-focus-ring
                  motion-reduce:transition-none
                  ${
                    isSelected
                      ? "bg-secondary-hover font-semibold text-primary"
                      : "text-foreground hover:bg-secondary-hover"
                  }
                `}
              >
                {option.label}

                {isSelected && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
