import { motion, useScroll, useTransform } from "framer-motion";
import { Component, Suspense, lazy, useEffect, useState } from "react";

import { useIsMobile, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useActiveSection } from "../hooks/useActiveSection";
import { useWebGLSupport } from "../hooks/useWebGLSupport";
import { STAGE_IDS } from "../three/stages";

const HeroScene = lazy(() => import("../three/HeroScene"));

const SceneFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[12%]" aria-hidden="true">
    <div className="fallback-orb h-[42vmin] w-[42vmin]" />
  </div>
);

// If WebGL fails mid-session (context loss, driver issues), show the CSS orb instead of a blank page.
class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}

// Stop rendering while the tab is hidden.
const usePageVisible = () => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
};

/**
 * One fixed WebGL scene behind the whole page: full strength in the hero,
 * then dimmed so the 3D world keeps moving behind every section as you scroll.
 */
const SceneBackground = () => {
  const webgl = useWebGLSupport();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const visible = usePageVisible();
  const activeSection = useActiveSection(STAGE_IDS);
  const { scrollY } = useScroll();
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const opacity = useTransform(scrollY, [0, vh * 0.9], [isMobile ? 0.6 : 1, isMobile ? 0.35 : 0.6]);

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5]" style={{ opacity }}>
      {webgl ? (
        <SceneBoundary>
          <Suspense fallback={<SceneFallback />}>
            <HeroScene active={visible} compact={isMobile} reducedMotion={reducedMotion} stageId={activeSection || "home"} />
          </Suspense>
        </SceneBoundary>
      ) : (
        <SceneFallback />
      )}
    </motion.div>
  );
};

export default SceneBackground;
