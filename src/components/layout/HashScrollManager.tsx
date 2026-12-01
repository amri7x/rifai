import { useEffect } from "react";
import { useLocation } from "react-router";

const getScrollBehavior = (): ScrollBehavior => (
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
);

export const HashScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const behavior = getScrollBehavior();

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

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
