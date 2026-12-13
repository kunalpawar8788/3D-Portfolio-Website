import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

import { useIsDesktopPointer, usePrefersReducedMotion } from "../hooks/useMediaQuery";

/**
 * 3D tilt + pointer-following spotlight. Falls back to a flat card on touch or reduced motion.
 */
const TiltCard = ({ children, className = "", max = 8, glare = true, as = "div", ...rest }) => {
  // Call both hooks on every render: React requires the same hooks in the same order.
  const isDesktopPointer = useIsDesktopPointer();
  const prefersReducedMotion = usePrefersReducedMotion();
  const enabled = isDesktopPointer && !prefersReducedMotion;
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${px}% ${py}%, rgba(96,165,250,0.16), transparent 45%)`;

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    px.set(x * 100);
    py.set(y * 100);
    if (!enabled) return;
    rx.set((0.5 - y) * max);
    ry.set((x - 0.5) * max);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      {...rest}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d", ...(rest.style || {}) }}
      className={`group relative ${className}`}
    >
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}
      {children}
    </Component>
  );
};

export default TiltCard;
