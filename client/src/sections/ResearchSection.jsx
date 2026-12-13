import { motion } from "framer-motion";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";

import MagneticButton from "../components/MagneticButton";
import SectionHeading from "../components/SectionHeading";
import { research } from "../data/portfolio";

// Decorative "explainability" graphic: a small network whose links light up in sequence.
const NODES = [
  [40, 60], [40, 140], [40, 220],
  [150, 40], [150, 120], [150, 200], [150, 260],
  [260, 100], [260, 180],
  [350, 140],
];
const LINKS = [
  [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
  [3, 7], [4, 7], [4, 8], [5, 8], [6, 8],
  [7, 9], [8, 9],
];

const NetworkGraphic = () => (
  <svg viewBox="0 0 390 300" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="research-link" x1="0" x2="1">
        <stop offset="0" stopColor="#3b82f6" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
    {LINKS.map(([from, to], index) => (
      <motion.line
        key={`${from}-${to}`}
        x1={NODES[from][0]}
        y1={NODES[from][1]}
        x2={NODES[to][0]}
        y2={NODES[to][1]}
        stroke="url(#research-link)"
        strokeWidth={index % 3 === 0 ? 2 : 1}
        initial={{ pathLength: 0, opacity: 0.15 }}
        whileInView={{ pathLength: 1, opacity: index % 3 === 0 ? 0.9 : 0.35 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 + index * 0.08 }}
      />
    ))}
    {NODES.map(([cx, cy], index) => (
      <motion.circle
        key={`${cx}-${cy}`}
        cx={cx}
        cy={cy}
        r={index === NODES.length - 1 ? 10 : 6}
        fill={index === NODES.length - 1 ? "#22d3ee" : "#0b0f1f"}
        stroke={index === NODES.length - 1 ? "#67e8f9" : "#60a5fa"}
        strokeWidth="1.5"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 + index * 0.05 }}
      />
    ))}
  </svg>
);

const ResearchSection = () => (
  <section id="research" className="section">
    <div className="mx-auto max-w-7xl">
      <SectionHeading eyebrow="07 · Research" title="Published research" />

      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong glow-border relative grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.4fr_1fr]"
      >
        <div className="relative z-10 p-8 md:p-12">
          <span className="chip !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-200">
            <FiFileText aria-hidden="true" /> Research Paper · IJISRT
          </span>
          <h3 className="mt-6 font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold leading-tight text-white">
            {research.title}
          </h3>
          <p className="mt-3 text-sm text-sky-300">Published in {research.venue}</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-slate-300">{research.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {research.themes.map((theme) => (
              <li key={theme} className="chip">
                {theme}
              </li>
            ))}
          </ul>
          <MagneticButton
            href={research.link}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            className="mt-9"
            data-cursor-label="Read"
          >
            Read the paper <FiArrowUpRight />
          </MagneticButton>
        </div>

        <div className="relative hidden items-center justify-center border-l border-white/5 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_70%)] p-8 lg:flex">
          <NetworkGraphic />
        </div>
      </motion.article>
    </div>
  </section>
);

export default ResearchSection;
