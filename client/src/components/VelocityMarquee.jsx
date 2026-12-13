import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { useRef } from "react";

import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

const Row = ({ items, baseVelocity, outline = false }) => {
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const direction = useRef(1);
  const translate = useTransform(x, (value) => `${wrap(-50, 0, value)}%`);

  // Drifts on its own and speeds up (or reverses) with scroll velocity.
  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const boost = factor.get();
    if (boost < 0) direction.current = -1;
    else if (boost > 0) direction.current = 1;
    const move = direction.current * baseVelocity * (delta / 1000) * (1 + Math.abs(boost));
    x.set(x.get() + move);
  });

  const content = [...items, ...items];

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0 items-center gap-10 pr-10" style={{ x: translate }}>
        {content.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span
              className={`font-display text-[clamp(2rem,6vw,5rem)] font-bold uppercase tracking-tight ${
                outline ? "text-transparent [-webkit-text-stroke:1px_rgba(148,163,255,0.45)]" : "text-gradient"
              }`}
            >
              {item}
            </span>
            <span className="h-3 w-3 rotate-45 bg-gradient-to-br from-electric to-cyan" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/** Two counter-scrolling rows of words whose speed follows how fast you scroll. */
const VelocityMarquee = ({ top, bottom }) => (
  <div aria-hidden="true" className="relative -rotate-2 select-none space-y-2 py-16">
    <Row items={top} baseVelocity={-3} />
    <Row items={bottom} baseVelocity={3} outline />
  </div>
);

export default VelocityMarquee;
