import { motion, useMotionValue, useSpring } from "framer-motion";
import { forwardRef, useRef } from "react";

import { useIsDesktopPointer, usePrefersReducedMotion } from "../hooks/useMediaQuery";

const VARIANTS = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
  icon: "btn btn-ghost !p-0 h-11 w-11",
};

/**
 * Button or link that is pulled toward the pointer on desktop.
 * Renders <a> when `href` is set, <button> otherwise.
 */
const MagneticButton = forwardRef(
  ({ href, children, variant = "primary", strength = 0.3, className = "", ...rest }, forwardedRef) => {
    const localRef = useRef(null);
    const ref = forwardedRef || localRef;
    // Call both hooks on every render: React requires the same hooks in the same order.
    const isDesktopPointer = useIsDesktopPointer();
    const prefersReducedMotion = usePrefersReducedMotion();
    const enabled = isDesktopPointer && !prefersReducedMotion;

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 220, damping: 15, mass: 0.3 });
    const springY = useSpring(y, { stiffness: 220, damping: 15, mass: 0.3 });

    const onMove = (event) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((event.clientX - rect.left - rect.width / 2) * strength);
      y.set((event.clientY - rect.top - rect.height / 2) * strength);
    };

    const reset = () => {
      x.set(0);
      y.set(0);
    };

    const Component = href ? motion.a : motion.button;
    const extra = href ? { href } : { type: rest.type || "button" };

    return (
      <Component
        ref={ref}
        {...extra}
        {...rest}
        onPointerMove={onMove}
        onPointerLeave={reset}
        whileTap={{ scale: 0.96 }}
        style={{ x: springX, y: springY, ...(rest.style || {}) }}
        className={`${VARIANTS[variant] || VARIANTS.primary} ${className}`}
      >
        {children}
      </Component>
    );
  }
);

MagneticButton.displayName = "MagneticButton";

export default MagneticButton;
