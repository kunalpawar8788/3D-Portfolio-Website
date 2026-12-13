import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowDown, FiArrowRight, FiDownload, FiMail } from "react-icons/fi";

import MagneticButton from "../components/MagneticButton";
import RevealText from "../components/RevealText";
import ScrambleText from "../components/ScrambleText";
import { profile } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

const useIstClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
};

const FOCUS = ["RAG systems", "Semantic search", "LLM evaluation", "Agentic workflows", "GenAI apps in Python"];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

const HeroSection = ({ ready = true }) => {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const time = useIstClock();

  // Subtle parallax: content drifts up and fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const base = ready ? 0.1 : 99; // Hold intro animations until the loader is gone.

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-24 pt-28 md:px-10"
      aria-label="Introduction"
    >
      {/* Readability vignette over the scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(3,4,10,0.85),transparent_60%)] md:bg-[radial-gradient(ellipse_at_15%_50%,rgba(3,4,10,0.9),transparent_55%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl"
      >
        <div className="pointer-events-auto max-w-3xl">
          {ready && (
            <>
              <motion.div {...fadeUp(base)} className="glass inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs text-slate-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{profile.availability || "Open to opportunities"}</span>
                <span className="text-white/20">|</span>
                <span className="font-mono">Pune, IN {time && `· ${time} IST`}</span>
              </motion.div>

              <h1 className="mt-7 font-display text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
                <RevealText text="Kunal" immediate delay={base + 0.1} stagger={0.08} className="block" />
                <RevealText
                  text="Pawar"
                  immediate
                  delay={base + 0.2}
                  className="block"
                  wordClassName="text-gradient animate-shimmer"
                />
              </h1>

              <motion.ul {...fadeUp(base + 0.45)} className="mt-6 flex flex-col items-start gap-1 font-display sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 text-[clamp(0.95rem,1.6vw,1.2rem)] text-slate-200">
                {profile.roles.map((role, index) => (
                  <li key={role} className="flex items-center gap-3">
                    {index > 0 && <span className="hidden h-1 w-1 rounded-full bg-sky-400/70 sm:block" aria-hidden="true" />}
                    {role}
                  </li>
                ))}
              </motion.ul>

              <motion.p {...fadeUp(base + 0.5)} className="mt-5 font-mono text-sm text-slate-400 md:text-base">
                <span className="text-slate-500">&gt; currently building with </span>
                <ScrambleText phrases={FOCUS} className="text-cyan-300" />
                <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-cyan-300/80" aria-hidden="true" />
              </motion.p>

              <motion.p {...fadeUp(base + 0.55)} className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
                {profile.intro}
              </motion.p>

              <motion.div {...fadeUp(base + 0.65)} className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticButton href="#projects" variant="primary" data-cursor-label="View">
                  View Projects <FiArrowRight />
                </MagneticButton>
                <MagneticButton href={profile.resume} download="Kunal_Pawar_Resume.pdf" variant="ghost">
                  <FiDownload /> Download Resume
                </MagneticButton>
                <MagneticButton href="#contact" variant="ghost">
                  <FiMail /> Contact Me
                </MagneticButton>
              </motion.div>

              <motion.div {...fadeUp(base + 0.75)} className="mt-8 flex items-center gap-3">
                <MagneticButton
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="icon"
                  aria-label="GitHub profile"
                  strength={0.4}
                >
                  <FaGithub className="text-lg" />
                </MagneticButton>
                <MagneticButton
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="icon"
                  aria-label="LinkedIn profile"
                  strength={0.4}
                >
                  <FaLinkedinIn className="text-lg" />
                </MagneticButton>
                <span className="ml-2 hidden h-px w-16 bg-gradient-to-r from-white/30 to-transparent sm:block" aria-hidden="true" />
                <span className="hidden font-mono text-xs text-slate-500 sm:block">@{profile.githubHandle}</span>
                <span className="ml-4 hidden font-mono text-xs text-slate-600 lg:block">· move your mouse or click to pulse the core</span>
              </motion.div>
            </>
          )}
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-slate-500"
      >
        Scroll
        <motion.span
          animate={reducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 pt-1.5"
        >
          <FiArrowDown className="text-xs text-sky-300" />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default HeroSection;
