import { useEffect, useState } from "react";

// Tracks which section is currently in the middle of the viewport.
export const useActiveSection = (ids) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    // Sections are lazy-loaded, so retry until they exist.
    let attempts = 0;
    let timer;
    const observe = () => {
      const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
      elements.forEach((element) => observer.observe(element));
      if (elements.length < ids.length && attempts < 20) {
        attempts += 1;
        timer = window.setTimeout(observe, 500);
      }
    };
    observe();

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [ids]);

  return active;
};

