import { motion } from "framer-motion";
import { useState } from "react";
import { FaCodeBranch, FaGithub, FaStar } from "react-icons/fa";
import { FiArrowUpRight, FiClock } from "react-icons/fi";

import TiltCard from "./TiltCard";

const CATEGORY_LABEL = {
  ai: { text: "AI / LLM", tone: "!border-violet-400/40 !bg-violet-500/15 !text-violet-200" },
  fullstack: { text: "Full Stack", tone: "!border-sky-400/40 !bg-sky-500/15 !text-sky-200" },
  other: { text: "Project", tone: "" },
};

const ProjectCard = ({ project, index }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;
  const category = CATEGORY_LABEL[project.category] || CATEGORY_LABEL.other;
  const updated = project.updatedAt
    ? new Date(project.updatedAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    : null;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <TiltCard as="article" max={7} className="glass glow-border flex h-full flex-col overflow-hidden rounded-3xl">
        <div className="relative aspect-[1.9/1] overflow-hidden" style={{ transform: "translateZ(20px)" }}>
          {showImage ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              width="1200"
              height="630"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-electric/20 via-ink-800 to-violet/20">
              <FaGithub size={44} className="text-white/25" aria-hidden="true" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
          <span className={`chip absolute left-4 top-4 backdrop-blur-md ${category.tone}`}>{category.text}</span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold leading-snug text-white">{project.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

          {project.techStack?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li key={tech} className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  {tech}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5" title="Stars">
                <FaStar aria-hidden="true" /> {project.stars ?? 0}
              </span>
              <span className="inline-flex items-center gap-1.5" title="Forks">
                <FaCodeBranch aria-hidden="true" /> {project.forks ?? 0}
              </span>
              {updated && (
                <span className="inline-flex items-center gap-1.5" title="Last updated">
                  <FiClock aria-hidden="true" /> {updated}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="Code"
                className="btn btn-ghost !px-4 !py-2 text-sm"
                aria-label={`${project.title} source code on GitHub`}
              >
                <FaGithub /> Code
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-label="Live"
                  className="btn btn-primary !px-4 !py-2 text-sm"
                  aria-label={`${project.title} live demo`}
                >
                  Live Demo <FiArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.li>
  );
};

export default ProjectCard;
