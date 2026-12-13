import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";

import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { certifications } from "../data/portfolio";

const CertificationsSection = () => (
  <section id="certifications" className="section">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="05 · Certifications"
        title="Credentials & achievements"
        subtitle="Continuous learning across AI fundamentals, Generative AI, data science and problem solving."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <motion.li
            key={cert.title}
            initial={{ opacity: 0, y: 40, rotateX: -12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 900 }}
          >
            <TiltCard as="article" className="glass glow-border h-full overflow-hidden rounded-3xl p-6">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: cert.color }}
              />
              <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink-900/80 text-xl"
                    style={{ color: cert.color }}
                  >
                    <FiAward aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-slate-500">{cert.date}</span>
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{cert.issuer}</p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{cert.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default CertificationsSection;
