import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useState } from "react";
import { FaBrain, FaRobot } from "react-icons/fa";
import { FiCloud, FiCode, FiDatabase, FiLayout, FiSearch, FiServer, FiShield, FiTool } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

import SectionHeading from "../components/SectionHeading";
import { skillCategories } from "../data/portfolio";

const ICONS = {
  code: FiCode,
  brain: FaBrain,
  sparkles: HiSparkles,
  robot: FaRobot,
  server: FiServer,
  layout: FiLayout,
  database: FiDatabase,
  cloud: FiCloud,
  tools: FiTool,
  search: FiSearch,
  shield: FiShield,
};

// Highlight the AI categories in the bento layout.
const WIDE = new Set(["genai", "rag"]);

const SkillCard = ({ category, index, active, onActivate }) => {
  const Icon = ICONS[category.icon] || FiCode;
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(99,102,241,0.18), transparent 60%)`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set(event.clientX - rect.left);
        my.set(event.clientY - rect.top);
      }}
      onPointerEnter={onActivate}
      onFocus={onActivate}
      tabIndex={0}
      aria-label={`${category.title}: ${category.skills.join(", ")}`}
      className={`group glass glow-border relative overflow-hidden rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 ${
        WIDE.has(category.key) ? "md:col-span-2 lg:col-span-1" : ""
      } ${active ? "ring-1 ring-sky-400/30" : ""}`}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric/20 to-violet/30 text-xl text-sky-200 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:text-white">
            <Icon />
          </span>
          <span className="font-mono text-xs text-slate-600">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-5 font-display text-lg font-semibold text-white">{category.title}</h3>
        <ul className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
          {category.skills.map((skill, skillIndex) => (
            <motion.li
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + skillIndex * 0.04 }}
              className="chip transition-colors duration-300 group-hover:border-sky-400/30 group-hover:text-white"
            >
              {skill}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

const SkillsSection = () => {
  const [active, setActive] = useState(skillCategories[0].key);

  return (
    <section id="skills" className="section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="03 · Skills"
          title="A toolkit from model to production"
          subtitle="Nine areas I work across, from LLMs, RAG and evaluation to the Python, APIs and cloud that put them in front of people."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.key}
              category={category}
              index={index}
              active={active === category.key}
              onActivate={() => setActive(category.key)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
