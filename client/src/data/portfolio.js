// Single source of truth for the portfolio's personal content.
// Everything here comes from the existing site and the resume in client/public.
// Edit this file to update copy without touching components.

export const profile = {
  name: "Kunal Pawar",
  firstName: "Kunal",
  title: "Generative AI Engineer",
  roles: ["Generative AI Engineer", "LLMs & RAG", "Semantic Search", "Python"],
  location: "Pune, Maharashtra, India",
  timezone: "Asia/Kolkata",
  intro:
    "Generative AI Engineer at Zensar Technologies. I build GenAI applications, RAG systems and vector-based semantic search in Python with FastAPI, OpenAI, Gemini and Llama 3.",
  email: "kunalpawar8805@gmail.com",
  phone: "+91 87882 72946",
  phoneHref: "tel:+918788272946",
  resume: "/Kunal_Pawar_Resume.pdf",
  github: "https://github.com/kunalpawar8788",
  githubHandle: "kunalpawar8788",
  linkedin: "https://www.linkedin.com/in/kunal-pawar-309431311/",
  availability: "Available to join within 30 days",
  linkedinCertifications: "https://www.linkedin.com/in/kunal-pawar-309431311/details/certifications/",
};

// "How I build with AI": each step uses skills listed in skillCategories.
export const aiWorkflow = [
  {
    key: "frame",
    title: "Frame the problem",
    detail: "Turn a business need into a clear task an AI system can solve, with inputs, outputs and success checks.",
    tools: ["Python", "Pandas", "EDA"],
  },
  {
    key: "prompt",
    title: "Design the prompts",
    detail: "Few-shot and chain-of-thought prompts, structured outputs and tool calling, iterated until answers are reliable.",
    tools: ["OpenAI", "Claude", "Gemini", "Llama 3"],
  },
  {
    key: "ground",
    title: "Ground it in data",
    detail: "Extract, chunk and embed documents, store them in a vector database and retrieve only the relevant context.",
    tools: ["RAG", "FAISS", "ChromaDB", "Sentence Transformers"],
  },
  {
    key: "orchestrate",
    title: "Orchestrate & evaluate",
    detail: "Chain steps into agentic workflows, then test outputs for hallucinations, instruction-following and bias.",
    tools: ["LangChain", "LangGraph", "LLM Evaluation", "XAI"],
  },
  {
    key: "ship",
    title: "Ship it to people",
    detail: "Wrap it in a fast API and a clear interface, containerize it and deploy it to the cloud.",
    tools: ["FastAPI", "React.js", "Docker", "AWS / Azure"],
  },
];

export const about = {
  paragraphs: [
    "I have 1+ year of professional and project experience building GenAI applications, RAG systems and vector-based semantic search in Python with FastAPI, OpenAI, Gemini and Llama 3. At Zensar Technologies I evaluate GenAI outputs across text, image and video for accuracy, hallucinations and instruction-following, and design the prompts behind LLM-based applications.",
    "I built an end-to-end RAG document chatbot (FAISS, ChromaDB) that answers only from retrieved context, and an AI interview assessment system that integrates 3 LLM providers, scores answers semantically with Sentence Transformers and transcribes voice with Whisper. I have working knowledge of LangChain, LangGraph, LlamaIndex and knowledge graphs, am hands-on with Docker, Kubernetes, AWS and Azure, and have published work in Explainable AI, bias detection and responsible AI.",
  ],
  interests: [
    { title: "Generative AI & LLMs", detail: "Building GenAI apps with OpenAI, Claude, Gemini and Llama 3, from prompt design to structured outputs and tool calling." },
    { title: "RAG & Semantic Search", detail: "Document pipelines, embeddings and vector databases (FAISS, ChromaDB) that ground answers in real context." },
    { title: "Agentic AI", detail: "AI agents and multi-step workflows with LangChain, LangGraph, LlamaIndex and MCP." },
    { title: "LLM Evaluation & Responsible AI", detail: "Hallucination detection, instruction-following evaluation, guardrails, Explainable AI and fairness." },
    { title: "Python, APIs & Cloud", detail: "FastAPI and Node.js backends, PostgreSQL and MongoDB, shipped with Docker, Kubernetes, AWS and Azure." },
  ],
  education: {
    degree: "Master of Computer Applications (MCA)",
    school: "Alard School of Business Management, Pune",
    period: "2024 - 2026 · CGPA 8.46",
  },
};

export const experiences = [
  {
    role: "Prompt Engineer",
    company: "Zensar Technologies",
    period: "March 2026 - Present",
    type: "Full-time",
    current: true,
    summary:
      "Evaluating and improving GenAI applications across text, image and video, and designing prompts for production-grade LLM solutions. Pune, India.",
    points: [
      "Evaluate and validate outputs of GenAI applications across 3 modalities (text, image, video) on accuracy, relevance, coherence and instruction-following to support production-grade LLM solutions.",
      "Design and refine prompts for LLM-based applications to improve response quality, contextual relevance and adherence to task requirements.",
      "Run comparative evaluations of multiple LLM outputs, select the best-performing responses, and flag hallucinations, inconsistencies and gaps to improve reliability.",
      "Assess summaries and image/video captions for quality, consistency and instruction adherence, supporting data quality across AI workflows.",
      "Provide structured feedback for continuous model improvement and analyze prompting effectiveness to improve the reliability of AI solutions.",
    ],
    tech: ["Prompt Engineering", "LLM Evaluation", "Hallucination Detection", "Generative AI", "Multimodal AI"],
  },
  {
    role: "Software Developer Intern",
    company: "Hummingbyte Tech Pvt Ltd",
    period: "February 2025 - August 2025 (6 months)",
    type: "Internship",
    current: false,
    summary:
      "Built full stack features on the MERN stack, from REST APIs and databases to responsive React interfaces, and got hands-on with Docker and Kubernetes.",
    points: [
      "Built and maintained RESTful APIs using Node.js and Express.js for integration between front-end applications and backend services, exchanging data in JSON.",
      "Worked with MongoDB and SQL databases for structured data storage and retrieval in data-driven application workflows.",
      "Developed responsive React.js interfaces (HTML, CSS, Tailwind CSS) integrated with REST APIs via AJAX.",
      "Tested, debugged and documented API endpoints with Postman to verify request/response behavior, edge cases and reliability.",
      "Containerized applications with Docker and gained hands-on exposure to Kubernetes deployment and orchestration.",
      "Used Git and GitHub for version control, including branching, pull requests and code reviews in a team workflow.",
    ],
    tech: ["Node.js", "Express.js", "React.js", "MongoDB", "SQL", "Docker", "Kubernetes", "Postman"],
  },
];

// Icon keys map to react-icons in SkillsSection.
export const skillCategories = [
  {
    key: "genai",
    title: "GenAI & LLMs",
    icon: "sparkles",
    skills: ["OpenAI", "Anthropic (Claude)", "Gemini", "Llama 3", "Hugging Face", "Open-Source LLMs", "Prompt Design", "Few-Shot & Chain-of-Thought", "Structured Outputs", "Tool & Function Calling", "Context Windows & Memory", "AI Coding Assistants"],
  },
  {
    key: "rag",
    title: "RAG & Semantic Search",
    icon: "search",
    skills: ["Retrieval-Augmented Generation", "Embeddings", "FAISS", "ChromaDB", "Semantic Search", "Cosine Similarity", "Sentence Transformers", "Knowledge Graphs"],
  },
  {
    key: "agentic",
    title: "Agentic AI & Workflows",
    icon: "robot",
    skills: ["LangChain", "LangGraph", "LlamaIndex", "AI Agents", "Agentic Workflows", "Model Context Protocol (MCP)"],
  },
  {
    key: "eval",
    title: "LLM Evaluation & Responsible AI",
    icon: "shield",
    skills: ["LLM Evaluation", "Hallucination Detection", "Instruction-Following Evaluation", "AI Guardrails & Security", "Explainable AI (XAI)", "Bias Detection & Fairness"],
  },
  {
    key: "data",
    title: "Data & Document Pipelines",
    icon: "database",
    skills: ["Python", "SQL", "ETL/ELT", "Pandas", "NumPy", "PDF Text Extraction", "Chunking", "Embedding Generation", "Vector Storage", "Text Preprocessing", "Whisper (speech-to-text)"],
  },
  {
    key: "ml",
    title: "Machine Learning",
    icon: "brain",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Random Forest", "Feature Engineering", "EDA"],
  },
  {
    key: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: ["FastAPI", "REST APIs", "Node.js", "Express.js", "Streamlit", "Postman"],
  },
  {
    key: "databases",
    title: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Firebase"],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "Git & GitHub", "CI/CD (Vercel)", "GCP (working knowledge)", "Databricks (working knowledge)", "Snowflake (working knowledge)"],
  },
];

// AI projects from the resume, shown above the live GitHub list.
export const featuredProjects = [
  {
    title: "RAG-Based Document Chatbot",
    summary:
      "End-to-end RAG application: PDF text extraction, chunking, embeddings, vector storage in FAISS and ChromaDB, and semantic search retrieval. Prompts make the model answer only from retrieved context and say when information is missing, reducing hallucinations.",
    points: ["2 vector databases (FAISS, ChromaDB)", "Tuned chunk size, overlap and context preservation"],
    tech: ["Python", "LLMs", "RAG", "Embeddings", "FAISS", "ChromaDB", "Prompt Design"],
  },
  {
    title: "AI-Powered Interview Assessment System",
    summary:
      "GenAI app with a FastAPI backend that integrates 3 LLM providers (Gemini, OpenAI, Llama 3) to generate personalized technical and HR questions from a resume, skills and target role, then scores answers semantically.",
    points: ["Semantic scoring with Sentence Transformers and cosine similarity", "Whisper voice interviews, AI feedback and a PostgreSQL analytics dashboard"],
    tech: ["Python", "FastAPI", "React.js", "Gemini / OpenAI / Llama 3", "Sentence Transformers", "Whisper", "PostgreSQL", "Streamlit"],
  },
  {
    title: "3D Interactive Portfolio Website",
    summary:
      "This site: a React and Three.js single-page app with a Node.js/Express REST API on Firebase Realtime Database (responses under 200 ms) and credentials kept in environment variables.",
    points: ["Vercel CI/CD with zero-downtime releases on every main merge"],
    tech: ["React.js", "Three.js", "Node.js", "Express.js", "Firebase", "Vite", "Vercel"],
  },
];

// Certifications shown on the site, in this order (put the newest at the top).
// New badges you earn on Credly appear automatically above these
// (see api/certifications.js); a Credly badge with the same title replaces its entry here.
// issuer, date and url are optional: leave them out if you don't have them.
export const certifications = [
  {
    title: "Azure AI Cloud Solutions (AI-200): Azure Container Registry Image Management",
    issuer: "RPG",
    date: "2026",
    skills: ["Microsoft Azure", "Azure Container Registry", "AI Cloud Solutions"],
  },
  {
    title: "Oracle Cloud Infrastructure AI Foundations Associate: Certification Overview",
    issuer: "RPG",
    date: "2026",
    skills: ["Oracle Cloud", "AI Fundamentals", "Machine Learning", "Cloud Computing"],
  },
  {
    title: "L0 Semiconductors Domain Course",
    skills: ["Semiconductors", "Domain Knowledge"],
  },
  {
    title: "AI Fluency Framework",
    issuer: "Anthropic · Claude Academy",
    skills: ["Delegation", "Description", "Discernment", "Diligence"],
  },
  {
    title: "Kubernetes Application Developer: Workload and Container Image Fundamentals",
    skills: ["Kubernetes", "Containers", "Cloud Native"],
  },
  {
    title: "AWS Data Engineer Associate 2025: Transforming Data on AWS",
    date: "August 10, 2026",
    skills: ["Data Transformation", "Data Pipelines", "AWS"],
  },
  {
    title: "AWS Data Engineer Associate 2025: Batch & Streaming Data Ingestion",
    skills: ["Batch Ingestion", "Streaming Data", "AWS"],
  },
  {
    title: "AWS Technical Essentials",
    issuer: "Amazon Web Services",
    date: "2026",
    skills: ["AWS Core Services", "Cloud Architecture"],
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "2026",
    skills: ["EC2, S3, RDS, Lambda", "IAM & Security", "Cloud Computing"],
  },
  {
    title: "Using AI to Improve the Employee Experience",
    issuer: "Skillsoft",
    skills: ["AI Workflows", "Productivity", "Digital Transformation"],
  },
  {
    title: "Cumulus Linux Administration",
    issuer: "NVIDIA",
    skills: ["Data Center Networking", "BGP", "VXLAN & EVPN"],
  },
  {
    title: "NetQ Deployment and Installation",
    issuer: "NVIDIA",
    skills: ["AI Infrastructure", "Network Monitoring", "Data Center"],
  },
  {
    title: "NVIDIA Run:ai Platform Deployment",
    issuer: "NVIDIA",
    date: "2026",
    skills: ["AI Infrastructure", "Kubernetes", "GPU Workloads", "MLOps"],
  },
  {
    title: "AI Infrastructure and Operations Fundamentals",
    issuer: "NVIDIA",
    date: "2026",
    skills: ["AI Infrastructure", "GPU Computing", "Generative AI", "AI Operations"],
  },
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
  venue: "International Journal of Innovative Science and Research Technology (IJISRT), 2025",
  summary:
    "Designed and evaluated an Explainable AI (XAI) system for automated resume screening with transparent, human-readable decision rationale. Contributed a bias-detection methodology, an interpretability layer and fairness evaluation metrics that support governance and compliance in AI workflows.",
  themes: ["Explainable AI", "Bias Detection", "Fairness Evaluation", "Responsible AI", "Resume Screening"],
  link: "https://www.ijisrt.com/explainable-aibased-resume-screening-system-to-reduce-hiring-bias-in-fresher-recruitment",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "ai-workflow", label: "AI" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
