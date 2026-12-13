import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";

import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

// Drives Lenis from GSAP's ticker so ScrollTrigger and smooth scrolling stay in sync.
const GsapBridge = () => {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;

    const raf = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, [lenis]);

  return null;
};

const SmoothScroll = ({ children }) => {
  const reducedMotion = usePrefersReducedMotion();

  // Native scrolling when the visitor prefers reduced motion.
  if (reducedMotion) return children;

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: { offset: -72, duration: 1.4 } }}>
      <GsapBridge />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
