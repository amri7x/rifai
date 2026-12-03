
import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type TechnicalBreakdownAccordionItem = {
  id: string;
  title: string;
  supportingLabel?: string;
  content: ReactNode;
};

export type TechnicalBreakdownAccordionProps = {
  items: readonly TechnicalBreakdownAccordionItem[];
};

type PendingScrollRestore = {
  itemId: string;
  viewportTop: number;
};

export const TechnicalBreakdownAccordion = ({
  items,
}: TechnicalBreakdownAccordionProps) => {
  const [openItems, setOpenItems] = useState<Set<string>>(
    () => new Set(),
  );

  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const pendingRestore = useRef<PendingScrollRestore | null>(null);

  useLayoutEffect(() => {
    const pending = pendingRestore.current;

    if (!pending) return;

    const trigger = triggerRefs.current.get(pending.itemId);

    if (!trigger) {
      pendingRestore.current = null;
      return;
    }

    const currentTop = trigger.getBoundingClientRect().top;
    const difference = currentTop - pending.viewportTop;

    if (Math.abs(difference) > 1) {
      window.scrollBy({
        top: difference,
        behavior: "instant",
      });
    }

    pendingRestore.current = null;
  }, [openItems]);

  const toggleItem = (itemId: string) => {
    const trigger = triggerRefs.current.get(itemId);

    setOpenItems((currentItems) => {
      const nextItems = new Set(currentItems);

      if (nextItems.has(itemId)) {
        if (trigger) {
          pendingRestore.current = {
            itemId,
            viewportTop: trigger.getBoundingClientRect().top,
          };
        }

        nextItems.delete(itemId);
      } else {
        pendingRestore.current = null;
        nextItems.add(itemId);
      }

      return nextItems;
    });
  };

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openItems.has(item.id);
        const triggerId = `technical-breakdown-${item.id}-trigger`;
        const panelId = `technical-breakdown-${item.id}-panel`;

        return (
          <section
            key={item.id}
            id={item.id}
            className="relative scroll-mt-28 rounded-xl border border-border bg-surface"
          >
            <button
              ref={(node) => {
                if (node) {
                  triggerRefs.current.set(item.id, node);
                } else {
                  triggerRefs.current.delete(item.id);
                }
              }}
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              style={
                isOpen
                  ? {
                      top: "calc(var(--site-header-height, 4rem) + 0.5rem)",
                    }
                  : undefined
              }
              className={[
                "flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left",
                "text-foreground transition-colors duration-150 hover:bg-secondary-hover",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
                "motion-reduce:transition-none",
                isOpen
                  ? "sticky z-30 rounded-b-none border-b border-border bg-surface shadow-sm"
                  : "",
              ].join(" ")}
            >
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">
                  {item.title}
                </span>

                {item.supportingLabel ? (
                  <span className="mt-1 block text-xs font-normal text-muted">
                    {item.supportingLabel}
                  </span>
                ) : null}
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={[
                  "size-5 shrink-0 text-muted transition-transform duration-200",
                  isOpen ? "rotate-180" : "",
                  "motion-reduce:transition-none",
                ].join(" ")}
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="space-y-7 px-5 pb-6 pt-5 text-sm leading-relaxed text-muted"
            >
              {item.content}
            </div>
          </section>
        );
      })}
    </div>
  );
};
