import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";
import { fetchProjects } from "../utils/api";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI & LLM" },
  { key: "fullstack", label: "Full Stack" },
  { key: "other", label: "Other" },
];

const INITIAL_COUNT = 6;

const Skeleton = () => (
  <li className="glass h-[420px] animate-pulse rounded-3xl" aria-hidden="true">
    <div className="aspect-[1.9/1] rounded-t-3xl bg-white/[0.04]" />
    <div className="space-y-3 p-6">
      <div className="h-5 w-2/3 rounded bg-white/[0.06]" />
      <div className="h-3 w-full rounded bg-white/[0.04]" />
      <div className="h-3 w-5/6 rounded bg-white/[0.04]" />
    </div>
  </li>
);

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchProjects()
      .then((data) => {
        if (cancelled) return;
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(
    () =>
      projects.reduce(
        (acc, project) => ({ ...acc, all: acc.all + 1, [project.category]: (acc[project.category] || 0) + 1 }),
        { all: 0 }
      ),
    [projects]
  );

  const filtered = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="section">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="04 · Projects"
            title="Selected work"
            subtitle="Pulled live from my GitHub. AI-powered and RAG projects come first, then full stack applications."
          />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost mb-14 text-sm"
          >
            <FaGithub /> github.com/{profile.githubHandle} <FiArrowUpRight />
          </a>
        </div>

        {status === "ready" && projects.length > 0 && (
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {FILTERS.filter((item) => item.key === "all" || counts[item.key]).map((item) => {
              const selected = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(item.key);
                    setShowAll(false);
                  }}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    selected ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full border border-sky-400/40 bg-gradient-to-r from-electric/25 to-violet/25"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    {item.label} <span className="ml-1 font-mono text-xs text-slate-500">{counts[item.key] || 0}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {status === "loading" && (
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} />
            ))}
          </ul>
        )}

        {status === "error" && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-slate-300">Projects couldn&apos;t be loaded right now.</p>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-primary mt-5">
              <FaGithub /> Browse them on GitHub
            </a>
          </div>
        )}

        {status === "ready" && (
          <motion.ul layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, index) => (
                <ProjectCard key={project._id || project.title} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}

        {status === "ready" && projects.length === 0 && (
          <p className="text-slate-400">No public projects found yet.</p>
        )}

        {status === "ready" && filtered.length > INITIAL_COUNT && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setShowAll((value) => !value)} className="btn btn-ghost">
              {showAll ? "Show fewer" : `Show all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
