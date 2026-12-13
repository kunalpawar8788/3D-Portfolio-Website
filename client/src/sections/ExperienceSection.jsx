import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { FiBriefcase, FiCheck } from "react-icons/fi";

import SectionHeading from "../components/SectionHeading";
import { experiences } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const timelineRef = useRef(null);
  const lineRef = useRef(null);

  // The timeline's glowing line draws itself as you scroll through the section.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: timelineRef.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        }
      );
    }, timelineRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="02 · Experience"
          title="Where I've been building"
          subtitle="From building MERN apps and REST APIs as an intern to evaluating and prompting enterprise GenAI applications."
        />

        <ol ref={timelineRef} className="relative ml-3 md:ml-6">
          <span aria-hidden="true" className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-white/10" />
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-sky-400 via-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(96,165,250,0.8)]"
          />

          {experiences.map((experience, index) => (
            <motion.li
              key={`${experience.company}-${experience.role}`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-12 pl-10 last:mb-0 md:pl-16"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-6 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-sky-300/60 bg-ink-900"
              >
                <span className={`h-2 w-2 rounded-full ${experience.current ? "bg-emerald-400" : "bg-sky-400"}`} />
                {experience.current && <span className="absolute h-full w-full animate-pulseRing rounded-full border border-emerald-400" />}
              </span>

              <article className="glass glow-border rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-violet text-white shadow-glow">
                      <FiBriefcase />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white md:text-2xl">{experience.role}</h3>
                      <p className="mt-1 text-sky-300">{experience.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <span className="font-mono text-xs text-slate-400">{experience.period}</span>
                    <span
                      className={`chip ${experience.current ? "!border-emerald-400/40 !bg-emerald-400/10 !text-emerald-300" : ""}`}
                    >
                      {experience.current ? "Current" : experience.type}
                    </span>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed text-slate-300">{experience.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                      <FiCheck className="mt-1 shrink-0 text-cyan-300" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                  {experience.tech.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
