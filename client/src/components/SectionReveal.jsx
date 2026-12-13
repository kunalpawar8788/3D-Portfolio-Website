import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

/**
 * Sections tilt up out of the page in 3D as they scroll into view,
 * then settle flat (no transform left behind once they're in place).
 */
const SectionReveal = ({ children }) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const rotateX = useTransform(progress, [0, 1], [22, 0]);
  const scale = useTransform(progress, [0, 1], [0.88, 1]);
  const y = useTransform(progress, [0, 1], [120, 0]);
  const opacity = useTransform(progress, [0, 0.6], [0, 1]);

  if (reduced) return <div ref={ref}>{children}</div>;

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, scale, y, opacity, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  );
};

export default SectionReveal;
