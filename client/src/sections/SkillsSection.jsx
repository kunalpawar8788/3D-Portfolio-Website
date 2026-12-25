import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  FaAws,
  FaBalanceScale,
  FaBrain,
  FaChartLine,
  FaCode,
  FaDatabase,
  FaEye,
  FaLayerGroup,
  FaMicrophone,
  FaProjectDiagram,
  FaRobot,
  FaSearch,
  FaServer,
  FaTools,
} from "react-icons/fa";
import {
  SiAnthropic,
  SiCelery,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGooglegemini,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiMeta,
  SiMlflow,
  SiMongodb,
  SiMysql,
  SiNginx,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPytest,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSqlite,
  SiTailwindcss,
  SiTensorflow,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

const skillGroups = {
  ai: [
    { name: "OpenAI", level: "Hands-on", icon: SiOpenai },
    { name: "Claude", level: "Hands-on", icon: SiAnthropic },
    { name: "Gemini", level: "Hands-on", icon: SiGooglegemini },
    { name: "Llama 3", level: "Hands-on", icon: SiMeta },
    { name: "Hugging Face", level: "Hands-on", icon: SiHuggingface },
    { name: "RAG & Embeddings", level: "Hands-on", icon: FaSearch },
    { name: "FAISS / ChromaDB", level: "Hands-on", icon: FaDatabase },
    { name: "Prompt Engineering", level: "Professional", icon: FaRobot },
    { name: "LLM Evaluation", level: "Professional", icon: FaBalanceScale },
    { name: "LangChain", level: "Working knowledge", icon: SiLangchain },
    { name: "LangGraph", level: "Working knowledge", icon: FaProjectDiagram },
  ],
  ml: [
    { name: "PyTorch", level: "Hands-on", icon: SiPytorch },
    { name: "TensorFlow", level: "Hands-on", icon: SiTensorflow },
    { name: "scikit-learn", level: "Hands-on", icon: SiScikitlearn },
    { name: "XGBoost", level: "Hands-on", icon: FaChartLine },
    { name: "YOLOv8 & ByteTrack", level: "Hands-on", icon: FaEye },
    { name: "OpenCV", level: "Hands-on", icon: SiOpencv },
    { name: "OCR / ANPR", level: "Hands-on", icon: FaBrain },
    { name: "Whisper", level: "Hands-on", icon: FaMicrophone },
    { name: "Pandas", level: "Hands-on", icon: SiPandas },
    { name: "NumPy", level: "Hands-on", icon: SiNumpy },
    { name: "MLflow", level: "Hands-on", icon: SiMlflow },
  ],
  languages: [
    { name: "Python", level: "Primary language", icon: SiPython },
    { name: "JavaScript", level: "Expert", icon: SiJavascript },
    { name: "TypeScript", level: "Hands-on", icon: SiTypescript },
    { name: "SQL", level: "Advanced", icon: SiMysql },
  ],
  web: [
    { name: "FastAPI", level: "Hands-on", icon: SiFastapi },
    { name: "React.js", level: "Expert", icon: SiReact },
    { name: "Node.js", level: "Expert", icon: SiNodedotjs },
    { name: "Express.js", level: "Advanced", icon: SiExpress },
    { name: "REST APIs", level: "Advanced", icon: FaServer },
    { name: "Celery", level: "Hands-on", icon: SiCelery },
    { name: "Three.js", level: "Hands-on", icon: SiThreedotjs },
    { name: "Tailwind CSS", level: "Expert", icon: SiTailwindcss },
    { name: "Vite", level: "Hands-on", icon: SiVite },
  ],
  database: [
    { name: "PostgreSQL", level: "Hands-on", icon: SiPostgresql },
    { name: "MongoDB", level: "Advanced", icon: SiMongodb },
    { name: "MySQL", level: "Intermediate", icon: SiMysql },
    { name: "SQLite", level: "Hands-on", icon: SiSqlite },
    { name: "Redis", level: "Hands-on", icon: SiRedis },
  ],
  devops: [
    { name: "Docker & Compose", level: "Intermediate", icon: SiDocker },
    { name: "Nginx", level: "Hands-on", icon: SiNginx },
    { name: "Git & GitHub", level: "Advanced", icon: SiGit },
    { name: "CI/CD (Vercel)", level: "Intermediate", icon: SiVercel },
    { name: "Pytest", level: "Hands-on", icon: SiPytest },
    { name: "Postman", level: "Advanced", icon: SiPostman },
    { name: "AWS", level: "Fundamentals", icon: FaAws },
  ],
};

const tabs = [
  { key: "ai", label: "GenAI & LLMs", icon: FaRobot, accent: "text-emerald-300" },
  { key: "ml", label: "ML & Vision", icon: FaBrain, accent: "text-violet-300" },
  { key: "languages", label: "Languages", icon: FaCode, accent: "text-sky-300" },
  { key: "web", label: "Web & APIs", icon: FaLayerGroup, accent: "text-cyan-300" },
  { key: "database", label: "Databases", icon: FaDatabase, accent: "text-yellow-300" },
  { key: "devops", label: "DevOps & Tools", icon: FaTools, accent: "text-orange-300" },
];

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState("ai");

  const activeSkills = useMemo(() => skillGroups[activeTab] || [], [activeTab]);

  return (
    <section id="skills" className="section-fade relative overflow-hidden px-6 py-18 md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-black/42 p-4 backdrop-blur-sm md:p-6"
        >
          <div className="mb-6 text-center">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.45rem)] font-bold text-white">
              Tech <span className="text-[#4dff81]">Arsenal</span>
            </h2>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 md:gap-2.5">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = tab.key === activeTab;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "border-white/35 bg-white/12 text-white shadow-[0_0_18px_rgba(77,255,129,0.18)]"
                      : "border-white/15 bg-transparent text-white/65 hover:border-white/28 hover:text-white/90"
                  }`}
                >
                  <TabIcon className={isActive ? "text-white" : tab.accent} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
          >
            {activeSkills.map((skill, index) => {
              const SkillIcon = skill.icon;

              return (
                <motion.div
                  key={`${activeTab}-${skill.name}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="group rounded-2xl bg-black/35 px-2 py-3 sm:p-3 transition hover:shadow-[0_0_20px_rgba(77,255,129,0.12)]"
                >
                  <div className="mx-auto mb-2 sm:mb-3 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-black/60 text-lg text-white/80 transition group-hover:text-[#7fff9f]">
                    <SkillIcon />
                  </div>
                  <p className="text-center font-display text-[0.92rem] leading-tight text-white sm:text-[1.05rem]">{skill.name}</p>
                  <p className="mt-1 text-center text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/45 sm:text-xs sm:tracking-[0.2em]">
                    {skill.level}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
