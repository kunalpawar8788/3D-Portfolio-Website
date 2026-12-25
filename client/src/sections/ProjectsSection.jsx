import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaEye, FaGithub, FaSearch } from "react-icons/fa";

import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { fetchProjects } from "../utils/api";

const featuredProjects = [
  {
    title: "OmniSense AI",
    tagline: "Computer Vision Traffic Analytics & ANPR",
    icon: FaEye,
    description:
      "Detects, tracks and counts vehicles in CCTV video, reads Indian number plates with multi-frame OCR voting, and estimates speed. Low-confidence results go to a human review queue instead of being guessed.",
    stats: ["~20 FPS on CPU", "10-page dashboard", "59 tests"],
    tech: ["YOLOv8", "ByteTrack", "OpenCV", "PaddleOCR", "PyTorch", "FastAPI", "Celery", "PostgreSQL", "React + TS", "Docker"],
  },
  {
    title: "RAG Document Chatbot",
    tagline: "Grounded Q&A over your documents",
    icon: FaSearch,
    description:
      "End-to-end RAG pipeline: PDF extraction, chunking, embeddings and semantic search across FAISS and ChromaDB. Prompts keep the model answering only from retrieved context, reducing hallucinations.",
    stats: ["2 vector DBs", "Tuned chunking", "Context-only answers"],
    tech: ["Python", "LLMs", "Embeddings", "FAISS", "ChromaDB", "Prompt Design"],
  },
];

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    const getProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProjects();
  }, []);

  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="section-fade relative px-6 py-18 pt-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Featured AI Projects"
          subtitle="Production-style AI systems, from model to working product."
        />

        <div className="mb-20 grid gap-7 lg:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-[#4dff81]/25 bg-black/50 backdrop-blur-md transition hover:border-[#4dff81]/60 hover:shadow-[0_0_30px_rgba(77,255,129,0.18)] p-5 sm:p-6 md:p-7"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4bff78] to-[#d4d93c] text-xl text-black shadow-[0_0_20px_rgba(77,255,129,0.35)]">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl text-white transition group-hover:text-[#7fff9f]">{project.title}</h3>
                    <p className="mt-0.5 text-[0.8rem] font-medium leading-snug text-[#7dffa8] sm:text-sm">{project.tagline}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-6 text-white/72">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 sm:grid sm:grid-cols-3">
                  {project.stats.map((stat) => (
                    <div key={stat} className="rounded-xl border border-[#4dff81]/20 bg-[#4dff81]/5 px-3 py-1.5 text-center text-[0.72rem] font-semibold text-white/85 sm:py-2 sm:text-xs">
                      {stat}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.7rem] font-medium sm:px-3 sm:text-xs text-white/70 transition group-hover:border-[#4dff81]/35">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <SectionHeading
          title="GitHub Projects"
          subtitle="All public projects from my GitHub account, shown here with live links and source code."
        />

        {!loading && !error && projects.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-200/25 bg-transparent px-4 py-3 backdrop-blur-sm shadow-[0_0_20px_rgba(103,232,249,0.08)]">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-white/75">
              <FaGithub className="text-white/85" />
              <span>Source: github.com/kunalpawar8788</span>
            </div>
            <div className="rounded-full border border-cyan-200/30 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 shadow-[0_0_14px_rgba(103,232,249,0.08)]">
              Total Projects: {projects.length}
            </div>
          </div>
        )}

        {loading && <p className="text-white/70">Loading projects...</p>}
        {error && <p className="text-red-300">{error}</p>}

        {!loading && !error && (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project._id || project.title} project={project} index={index} />
            ))}
          </div>
        )}

        {!loading && !error && projects.length > 3 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((previous) => !previous)}
              className="rounded-full border border-cyan-200/35 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/85 transition hover:border-cyan-100/80 hover:shadow-[0_0_18px_rgba(103,232,249,0.18)]"
            >
              {showAllProjects ? "Show Less" : "See More"}
            </button>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/60">
            No projects found. Seed the database or connect the GitHub repos list to populate this section.
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
