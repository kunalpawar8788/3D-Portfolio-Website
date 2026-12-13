import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const CountUp = ({ value, suffix = "", duration = 1.6 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);
  const numeric = typeof value === "number" && Number.isFinite(value);

  useEffect(() => {
    if (!inView || !numeric) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [duration, inView, numeric, value]);

  return (
    <span ref={ref}>
      {numeric ? display : "--"}
      {numeric ? suffix : ""}
    </span>
  );
};

export default CountUp;
