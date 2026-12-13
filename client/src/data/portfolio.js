// Single source of truth for the portfolio's personal content.
// Everything here comes from the existing site and the resume in client/public.
// Edit this file to update copy without touching components.

export const profile = {
  name: "Kunal Pawar",
  firstName: "Kunal",
  roles: ["Prompt Engineer", "Generative AI & LLM Engineer", "Full Stack Developer"],
  location: "Pune, Maharashtra, India",
  timezone: "Asia/Kolkata",
  intro:
    "Prompt Engineer at Zensar Technologies, working with Generative AI and large language models, and a full stack developer who ships with React, Node.js and Python.",
  email: "kunalpawar8805@gmail.com",
  phone: "+91 8788272946",
  phoneHref: "tel:+918788272946",
  resume: "/Kunal_Pawar_Resume.pdf",
  github: "https://github.com/kunalpawar8788",
  githubHandle: "kunalpawar8788",
  linkedin: "https://www.linkedin.com/in/kunal-pawar-309431311/",
};

export const about = {
  paragraphs: [
    "I'm a Prompt Engineer at Zensar Technologies, where I work on prompt design and practical AI solution workflows. My focus is on making large language models dependable in real products: clear instructions, grounded answers and outputs that hold up.",
    "Before AI, I built full stack applications on the MERN stack, and that foundation still shapes how I work. I care about the whole path from model to interface, including the API, the data and the experience on screen.",
  ],
  interests: [
    { title: "Generative AI", detail: "Building with generative models and designing the prompts that steer them." },
    { title: "Large Language Models", detail: "Prompting, evaluation and retrieval-grounded LLM applications." },
    { title: "Agentic AI", detail: "Multi-step AI workflows where models plan, call tools and act." },
    { title: "Python", detail: "Data processing, automation and ML with Pandas, NumPy and Scikit-learn." },
    { title: "Full Stack Development", detail: "React frontends and Node.js / Express APIs backed by MongoDB and Firebase." },
  ],
  education: {
    degree: "Master of Computer Applications (MCA)",
    school: "Alard School of Business Management, Pune",
    period: "2024 - 2026",
  },
};

export const experiences = [
  {
    role: "Prompt Engineer",
    company: "Zensar Technologies",
    period: "April 2026 - Present",
    type: "Full-time",
    current: true,
    summary:
      "Contributing to prompt design and practical AI solution workflows as part of Zensar's AI work.",
    points: [
      "Design and refine prompts for LLM-powered solutions.",
      "Contribute to practical AI solution workflows, from prompt iteration to usable output.",
    ],
    tech: ["Prompt Engineering", "Generative AI", "LLMs"],
  },
  {
    role: "Software Developer Intern",
    company: "Humming Byte Technologies Pvt. Ltd.",
    period: "February 2024 - August 2024",
    type: "Internship",
    current: false,
    summary:
      "Worked as a MERN stack intern on software development tasks, learning through real-world assignments in a professional environment.",
    points: [
      "Contributed to MERN stack software development tasks.",
      "Learned through real-world assignments alongside a professional team.",
      "Awarded a Certificate of Internship on 15 August 2024.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
];

// Icon keys map to react-icons in SkillsSection.
export const skillCategories = [
  {
    key: "languages",
    title: "Programming Languages",
    icon: "code",
    skills: ["Python", "JavaScript (ES6+)", "Java", "SQL"],
  },
  {
    key: "ai-ml",
    title: "AI & Machine Learning",
    icon: "brain",
    skills: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Explainable AI (XAI)"],
  },
  {
    key: "genai",
    title: "Generative AI & LLMs",
    icon: "sparkles",
    skills: ["Prompt Engineering", "Large Language Models", "Generative AI", "Retrieval-Augmented Generation"],
  },
  {
    key: "agentic",
    title: "Agentic AI",
    icon: "robot",
    skills: ["Agentic AI Workflows", "Multi-step AI Pipelines"],
  },
  {
    key: "backend",
    title: "Backend Development",
    icon: "server",
    skills: ["Node.js", "Express.js", "REST APIs", "Java (OOP, Multithreading)", "Spring Boot (learning)"],
  },
  {
    key: "frontend",
    title: "Frontend Development",
    icon: "layout",
    skills: ["React.js", "Tailwind CSS", "HTML5 & CSS3", "Bootstrap 5", "Three.js / R3F", "Responsive UI"],
  },
  {
    key: "databases",
    title: "Databases",
    icon: "database",
    skills: ["MongoDB", "MySQL", "SQLite", "PostgreSQL", "Firebase / Firestore"],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: ["Vercel", "Firebase (GCP)", "Docker (basics)", "GitHub Actions", "CI/CD"],
  },
  {
    key: "tools",
    title: "Developer Tools",
    icon: "tools",
    skills: ["Git & GitHub", "Postman", "VS Code", "Maven", "JUnit"],
  },
];

export const certifications = [
  {
    title: "Structured Approach to Problem Solving",
    issuer: "Fractal Analytics · Coursera",
    date: "2026",
    color: "#38bdf8",
    skills: ["Problem Solving", "Structured Thinking"],
  },
  {
    title: "Python for Data Science (CS250)",
    issuer: "Saylor Academy",
    date: "December 9, 2025",
    color: "#60a5fa",
    skills: ["Python", "Data Science", "67 Hours"],
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "September 28, 2025",
    color: "#818cf8",
    skills: ["AI Concepts", "Machine Learning Basics", "AI Ethics"],
  },
  {
    title: "Generative AI in Learning and Development",
    issuer: "LinkedIn Learning",
    date: "July 20, 2025",
    color: "#a78bfa",
    skills: ["Generative AI", "Artificial Intelligence", "Learning & Development"],
  },
  {
    title: "Finding, Sorting & Filtering Data in Microsoft Excel",
    issuer: "Coursera Project Network",
    date: "2025",
    color: "#22d3ee",
    skills: ["Data Management", "Excel", "Data Analysis"],
  },
];

export const research = {
  title: "Explainable AI-Based Resume Screening System to Reduce Hiring Bias in Fresher Recruitment",
  venue: "International Journal of Innovative Science and Research Technology (IJISRT)",
  summary:
    "This research uses Explainable Artificial Intelligence (XAI) to build a transparent resume screening system that helps reduce bias in fresher recruitment and supports fair hiring decisions.",
  themes: ["Explainable AI", "Fairness in Hiring", "Resume Screening", "Ethical AI"],
  link: "https://www.ijisrt.com/explainable-aibased-resume-screening-system-to-reduce-hiring-bias-in-fresher-recruitment",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
