import { 
    useEffect, 
    useRef, 
    useState, 
    type ReactNode 
} from "react";
import { Link, useLocation } from "react-router";
import { Container } from "./Container";

type SiteHeaderProps = {
  brandName?: string;
  themeControl?: ReactNode;
};

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader({
  brandName = "Rifai",
  themeControl,
}: SiteHeaderProps) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  
  useEffect(() => {
  if (location.pathname !== "/") {
    setActiveHref("");
    return;
  }

  const sections = navigationItems
        .map(({ href }) => document.getElementById(href.slice(1)))
        .filter(
        (section): section is HTMLElement => section !== null
        );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
        (entries) => {
        const visibleSections = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
            (a, b) =>
                a.boundingClientRect.top -
                b.boundingClientRect.top
            );

        const currentSection = visibleSections[0];

        if (currentSection) {
            setActiveHref(`#${currentSection.target.id}`);
        }
        },
        {
        root: null,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
        }
    );

    sections.forEach((section) => {
        observer.observe(section);
    });

    // Synchronize with direct URL hash and browser history.
    const syncHash = () => {
        const hash = window.location.hash;

        const isValidHash = navigationItems.some(
        (item) => item.href === hash
        );

        if (isValidHash) {
        setActiveHref(hash);
        }
    };

    window.addEventListener("hashchange", syncHash);

    syncHash();

    return () => {
        observer.disconnect();
        window.removeEventListener("hashchange", syncHash);
    };
    }, [location.pathname]);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const getLinkClasses = (href: string) => {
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

    return `${baseClasses} ${
      activeHref === href ? activeClasses : inactiveClasses
    }`;
  };

  const handleNavigation = (href: string) => {
    setActiveHref(href);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">

          {/* Brand */}
          <Link
            to="/"
            onClick={() => handleNavigation("#home")}
            className="shrink-0 text-lg font-bold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            {brandName}
          </Link>

          {/* Desktop / Tablet Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                to={`/${item.href}`}
                aria-current={
                  activeHref === item.href ? "location" : undefined
                }
                onClick={() => handleNavigation(item.href)}
                className={getLinkClasses(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Theme Control and Phone Menu Button */}
          <div className="flex shrink-0 items-center gap-2">
            {themeControl}

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={
                isMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring md:hidden"
            >
              <span
                aria-hidden="true"
                className="flex flex-col gap-1.5"
              >
                <span className="h-0.5 w-5 bg-current" />
                <span className="h-0.5 w-5 bg-current" />
                <span className="h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>

        {/* Phone Navigation */}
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
                key={item.href}
                to={`/${item.href}`}
                aria-current={
                  activeHref === item.href ? "location" : undefined
                }
                onClick={() => handleNavigation(item.href)}
                className={getLinkClasses(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
