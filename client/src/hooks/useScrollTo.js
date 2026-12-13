import { useLenis } from "lenis/react";
import { useCallback } from "react";

const NAV_OFFSET = -72;

// Scrolls to a section id (or "top") through Lenis when it's running, natively otherwise.
export const useScrollTo = () => {
  const lenis = useLenis();

  return useCallback(
    (target) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const element = target === "top" ? null : document.getElementById(target);

      if (target !== "top" && !element) return;

      if (lenis) {
        lenis.scrollTo(element ?? 0, { offset: element ? NAV_OFFSET : 0, duration: 1.4 });
      } else if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
        window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }

      if (target !== "top" && window.history?.replaceState) {
        window.history.replaceState(null, "", `#${target}`);
      }
    },
    [lenis]
  );
};
