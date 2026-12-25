import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";

const certifications = [
  {
    id: 1,
    title: "AI Infrastructure and Operations Fundamentals",
    organization: "NVIDIA",
    date: "2026",
    color: "#76B900",
    skills: ["AI Infrastructure", "GPU Operations", "MLOps"],
  },
  {
    id: 2,
    title: "Run:ai Platform Deployment",
    organization: "NVIDIA",
    date: "2026",
    color: "#76B900",
    skills: ["Run:ai", "GPU Orchestration", "Kubernetes"],
  },
  {
    id: 3,
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    organization: "Oracle",
    date: "2026",
    color: "#F80000",
    skills: ["OCI", "AI Foundations", "Machine Learning"],
  },
  {
    id: 4,
    title: "Azure AI Cloud Solutions (AI-200): Azure Container Registry Image Management",
    organization: "RPG",
    date: "2026",
    color: "#0078D4",
    skills: ["Azure", "Container Registry", "Cloud AI"],
  },
  {
    id: 5,
    title: "AWS Cloud Practitioner Essentials",
    organization: "AWS",
    date: "2026",
    color: "#FF9900",
    skills: ["AWS", "Cloud Concepts"],
  },
  {
    id: 6,
    title: "AWS Technical Essentials",
    organization: "AWS",
    date: "2026",
    color: "#FF9900",
    skills: ["AWS", "Compute & Storage"],
  },
  {
    id: 7,
    title: "Artificial Intelligence Fundamentals",
    organization: "IBM SkillsBuild",
    date: "Sep 28, 2025",
    color: "#0F62FE",
    skills: ["AI Concepts", "Machine Learning Basics", "AI Ethics"],
  },
  {
    id: 8,
    title: "Generative AI in Learning and Development",
    organization: "LinkedIn Learning",
    date: "Jul 20, 2025",
    color: "#0A66C2",
    skills: ["Generative AI", "Learning & Development"],
  },
];

const ResumeSection = () => {
  return (
    <section id="resume" className="section-fade relative overflow-hidden px-6 py-18 md:px-12 lg:px-20 mt-12 md:mt-16">
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          title="Certifications & Achievements"
          subtitle="Professional credentials and recognized learning achievements"
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/20 bg-black/60 p-4 backdrop-blur-md sm:p-6 transition duration-300 hover:border-white/30 hover:shadow-[0_0_24px_rgba(77,255,129,0.15)]"
            >
              <div className="mb-3 flex items-center gap-3 sm:mb-4 sm:gap-4">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-black/80 text-xl font-bold sm:h-14 sm:w-14 sm:text-2xl"
                  style={{ color: cert.color }}
                >
                  ◆
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
                    {cert.organization}
                  </p>
                  <p className="text-sm text-white/75">{cert.date}</p>
                </div>
              </div>

              <h3 className="font-display text-base font-semibold leading-snug text-white mb-3 sm:text-lg sm:mb-4 transition group-hover:text-[#4dff81]">
                {cert.title}
              </h3>

              <div className="flex flex-wrap gap-1.5 mb-3 sm:gap-2 sm:mb-4">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-block rounded-full border border-white/20 bg-white/8 px-2.5 py-1 text-[0.7rem] font-medium text-white/70 sm:px-3 sm:py-1.5 sm:text-xs transition group-hover:border-[#4dff81]/40 group-hover:text-white/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4dff81] font-semibold">
                <FiAward className="h-4 w-4" />
                <span>Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
