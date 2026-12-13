import { AnimatePresence } from "framer-motion";
import { Suspense, lazy, useCallback, useState } from "react";

import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import SceneBackground from "./components/SceneBackground";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import HeroSection from "./sections/HeroSection";

// Below-the-fold sections are split into their own chunks.
const AboutSection = lazy(() => import("./sections/AboutSection"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection"));
const SkillsSection = lazy(() => import("./sections/SkillsSection"));
const ProjectsSection = lazy(() => import("./sections/ProjectsSection"));
const CertificationsSection = lazy(() => import("./sections/CertificationsSection"));
const ResearchSection = lazy(() => import("./sections/ResearchSection"));
const ContactSection = lazy(() => import("./sections/ContactSection"));

const SectionFallback = () => <div className="min-h-[60vh]" aria-hidden="true" />;

const App = () => {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <SmoothScroll>
      <AnimatePresence>{loading && <Loader key="loader" onDone={finishLoading} />}</AnimatePresence>

      <div aria-hidden="true" className="page-backdrop pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="page-grid pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="page-noise pointer-events-none fixed inset-0 -z-10" />
      <SceneBackground />

      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="relative overflow-x-clip">
        <HeroSection ready={!loading} />
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ResearchSection />
          <ContactSection />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </SmoothScroll>
  );
};

export default App;
