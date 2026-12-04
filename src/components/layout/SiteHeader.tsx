import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useLocation } from "react-router";
import { Container } from "./Container";
import { ContactMenu } from "./ContactMenu";

export type SiteHeaderProps = {
  brandName?: string;
  themeControl?: ReactNode;
};

const navigationItems = [
  { label: "Home", to: "/", hash: "#home" },
  { label: "Projects", to: "/#projects", hash: "#projects" },
  { label: "About Me", to: "/#about", hash: "#about" },
] as const;

export const SiteHeader = ({
  brandName = "Rifai",
  themeControl,
}: SiteHeaderProps) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHash("");
      return;
    }

    setActiveHash(location.hash || "#home");

    const sections = navigationItems
      .map(({ hash }) => document.getElementById(hash.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (currentSection) {
          setActiveHash(`#${currentSection.target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.hash, location.pathname]);

  const getLinkClasses = (hash: string) => {
    const baseClasses = [
      "relative inline-flex min-h-10 items-center",
      "rounded-md px-3 py-2 text-sm",
      "transition-colors duration-150",
      "motion-reduce:transition-none",
      "focus-visible:outline-none",
      "focus-visible:ring-2 focus-visible:ring-focus-ring",
      "focus-visible:ring-offset-2",
    ].join(" ");

    const activeClasses = [
      "font-semibold text-primary",
      "after:absolute after:inset-x-3 after:bottom-1",
      "after:h-0.5 after:bg-primary",
    ].join(" ");

    const inactiveClasses = [
      "text-muted",
      "hover:bg-secondary-hover hover:text-primary",
    ].join(" ");

    return `${baseClasses} ${activeHash === hash ? activeClasses : inactiveClasses}`;
  };

  const handleNavigation = (hash: string) => {
    setActiveHash(hash);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => handleNavigation("#home")}
            className="shrink-0 text-lg font-bold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            {brandName}
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.hash}
                to={item.to}
                aria-current={activeHash === item.hash ? "location" : undefined}
                onClick={() => handleNavigation(item.hash)}
                className={getLinkClasses(item.hash)}
              >
                {item.label}
              </Link>
            ))}
            <ContactMenu />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {themeControl}

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((previous) => !previous)}
              className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring md:hidden"
            >
              <span aria-hidden="true" className="flex flex-col gap-1.5">
                <span className="h-0.5 w-5 bg-current" />
                <span className="h-0.5 w-5 bg-current" />
                <span className="h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!isMenuOpen}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setIsMenuOpen(false);
              menuButtonRef.current?.focus();
            }
          }}
          className="border-t border-border py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.hash}
                to={item.to}
                aria-current={activeHash === item.hash ? "location" : undefined}
                onClick={() => handleNavigation(item.hash)}
                className={getLinkClasses(item.hash)}
              >
                {item.label}
              </Link>
            ))}
            <div className="py-1">
              <ContactMenu mobile onSelect={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
};
