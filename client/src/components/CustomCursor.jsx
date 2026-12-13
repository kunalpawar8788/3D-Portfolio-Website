import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

import { useIsDesktopPointer, usePrefersReducedMotion } from "../hooks/useMediaQuery";

const INTERACTIVE = "a, button, input, textarea, select, label, [data-cursor]";

const CursorInner = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE) : null;
      setHovering(Boolean(target));
      setLabel(target?.getAttribute("data-cursor-label") || "");
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  const ringSize = label ? 72 : hovering ? 48 : 32;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-sky-300/60 text-[10px] font-semibold uppercase tracking-[0.18em] text-white mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.85 : 1,
          backgroundColor: hovering ? "rgba(96,165,250,0.18)" : "rgba(96,165,250,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {label}
      </motion.div>
    </div>
  );
};

// Desktop-only (fine pointer) and disabled for reduced motion.
const CustomCursor = () => {
  const isDesktop = useIsDesktopPointer();
  const reduced = usePrefersReducedMotion();
  if (!isDesktop || reduced) return null;
  return <CursorInner />;
};

export default CustomCursor;
