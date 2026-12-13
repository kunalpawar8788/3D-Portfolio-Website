import { motion } from "framer-motion";
import { FaBrain, FaRobot } from "react-icons/fa";
import { FiDatabase, FiTarget } from "react-icons/fi";
import { HiRocketLaunch, HiSparkles } from "react-icons/hi2";

import SectionHeading from "../components/SectionHeading";
import { aiWorkflow } from "../data/portfolio";

const ICONS = {
  frame: FiTarget,
  prompt: HiSparkles,
  ground: FiDatabase,
  orchestrate: FaRobot,
  ship: HiRocketLaunch,
};

// A signal that travels along the pipeline line, like data moving through a model.
const Pulse = ({ vertical, delay }) => (
  <motion.span
    aria-hidden="true"
    className="absolute h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_4px_rgba(125,211,252,0.6)]"
    style={vertical ? { left: "-3px" } : { top: "-3px" }}
    initial={vertical ? { top: "0%", opacity: 0 } : { left: "0%", opacity: 0 }}
    animate={
      vertical
        ? { top: ["0%", "100%"], opacity: [0, 1, 1, 0] }
        : { left: ["0%", "100%"], opacity: [0, 1, 1, 0] }
    }
    transition={{ duration: 4.5, delay, repeat: Infinity, ease: "linear" }}
  />
);

const AIWorkflowSection = () => (
  <section id="ai-workflow" className="section">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="04 · AI Workflow"
        title="How I build with AI"
        subtitle="From a vague idea to an AI feature people can use: the five steps I follow, and the tools I use at each one."
      />

      <div className="relative">
        {/* Connecting line: horizontal on large screens, vertical on phones and tablets. */}
        <div aria-hidden="true" className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-sky-400/50 via-violet-400/40 to-cyan-300/50 lg:hidden">
          <Pulse vertical delay={0} />
          <Pulse vertical delay={2.2} />
        </div>
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-sky-400/50 via-violet-400/40 to-cyan-300/50 lg:block">
          <Pulse delay={0} />
          <Pulse delay={2.2} />
        </div>

        <ol className="relative grid gap-5 lg:grid-cols-5">
          {aiWorkflow.map((step, index) => {
            const Icon = ICONS[step.key] || FaBrain;
            return (
              <motion.li
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16 lg:pl-0"
              >
                <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink-900 text-xl text-sky-200 shadow-[0_0_24px_rgba(99,102,241,0.35)] lg:relative lg:mx-auto lg:mb-5 lg:h-14 lg:w-14">
                  <Icon aria-hidden="true" />
                </span>
                <article className="glass glow-border h-full rounded-3xl p-5">
                  <p className="font-mono text-xs text-slate-500">Step {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.detail}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {step.tools.map((tool) => (
                      <li key={tool} className="chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default AIWorkflowSection;
