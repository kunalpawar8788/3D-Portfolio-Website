import { AnimatePresence } from "framer-motion";
import { Suspense, lazy, useCallback, useState } from "react";

import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import SceneBackground from "./components/SceneBackground";
import SectionReveal from "./components/SectionReveal";
import VelocityMarquee from "./components/VelocityMarquee";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import HeroSection from "./sections/HeroSection";

// Below-the-fold sections are split into their own chunks.
const AboutSection = lazy(() => import("./sections/AboutSection"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection"));
const SkillsSection = lazy(() => import("./sections/SkillsSection"));
const AIWorkflowSection = lazy(() => import("./sections/AIWorkflowSection"));
const ProjectsSection = lazy(() => import("./sections/ProjectsSection"));
const CertificationsSection = lazy(() => import("./sections/CertificationsSection"));
const ResearchSection = lazy(() => import("./sections/ResearchSection"));
const ContactSection = lazy(() => import("./sections/ContactSection"));

const MARQUEE_TOP = ["Generative AI", "LLMs", "RAG", "Semantic Search", "Agentic AI", "LLM Evaluation", "Explainable AI"];
const MARQUEE_BOTTOM = ["Python", "FastAPI", "LangChain", "FAISS", "PyTorch", "Docker", "AWS", "React"];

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
          <SectionReveal>
            <AboutSection />
          </SectionReveal>
          <VelocityMarquee top={MARQUEE_TOP} bottom={MARQUEE_BOTTOM} />
          <SectionReveal>
            <ExperienceSection />
          </SectionReveal>
          <SectionReveal>
            <SkillsSection />
          </SectionReveal>
          <SectionReveal>
            <AIWorkflowSection />
          </SectionReveal>
          <SectionReveal>
            <ProjectsSection />
          </SectionReveal>
          <SectionReveal>
            <CertificationsSection />
          </SectionReveal>
          <SectionReveal>
            <ResearchSection />
          </SectionReveal>
          <SectionReveal>
            <ContactSection />
          </SectionReveal>
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </SmoothScroll>
  );
};

export default App;
