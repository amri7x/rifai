import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

const getScrollBehavior = (): ScrollBehavior => (
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
);

export const HashScrollManager = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    const behavior = getScrollBehavior();

    // A route navigation without a hash should always start at the new page top.
    // Project detail routes use instant scrolling to avoid carrying over the
    // previous Home scroll position or animating through the old page.
    if (!location.hash) {
      window.scrollTo({
        top: 0,
        behavior: location.pathname === "/" ? behavior : "instant",
      });
      return;
    }

    // Preserve smooth anchor navigation on the Home page, including reduced motion.
    const targetId = decodeURIComponent(location.hash.slice(1));
    let frameId: number;
    let attempts = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({ behavior, block: "start" });
        return;
      }

      if (attempts < 10) {
        attempts += 1;
        frameId = window.requestAnimationFrame(scrollToTarget);
      }
    };

    frameId = window.requestAnimationFrame(scrollToTarget);

    return () => window.cancelAnimationFrame(frameId);
  }, [location.hash, location.key, location.pathname]);

  return null;
};
