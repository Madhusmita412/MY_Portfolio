import {
  Bot,
  BrainCircuit,
  Code2,
  Database,
  FlaskConical,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Wrench
} from "lucide-react";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_OWNER_NAME || "Madhusmita Choudhary",
  title: "AI/ML Engineer, Full Stack Developer & Research Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: process.env.CONTACT_EMAIL || "hello@example.com",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "madhu",
  description:
    "Professional developer portfolio for an AI/ML engineer, full stack developer, and research engineer building reliable intelligent systems."
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: Linkedin },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail }
];

export const skills = [
  {
    category: "Frontend",
    icon: Layers3,
    color: "text-cyan-300",
    items: [
      { name: "Next.js / React", level: 94 },
      { name: "TypeScript", level: 91 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 86 }
    ]
  },
  {
    category: "Backend",
    icon: Server,
    color: "text-amber-300",
    items: [
      { name: "Node.js APIs", level: 90 },
      { name: "Python / FastAPI", level: 88 },
      { name: "Auth & Security", level: 84 },
      { name: "System Design", level: 82 }
    ]
  },
  {
    category: "AI/ML",
    icon: BrainCircuit,
    color: "text-emerald-300",
    items: [
      { name: "Deep Learning", level: 89 },
      { name: "Computer Vision", level: 87 },
      { name: "NLP / LLM Apps", level: 85 },
      { name: "Research Workflows", level: 82 }
    ]
  },
  {
    category: "DevOps",
    icon: ShieldCheck,
    color: "text-sky-300",
    items: [
      { name: "Vercel / CI", level: 88 },
      { name: "Docker", level: 80 },
      { name: "Linux", level: 84 },
      { name: "Monitoring", level: 75 }
    ]
  },
  {
    category: "Databases",
    icon: Database,
    color: "text-rose-300",
    items: [
      { name: "PostgreSQL", level: 86 },
      { name: "Supabase", level: 82 },
      { name: "MongoDB", level: 78 },
      { name: "Vector Search", level: 76 }
    ]
  },
  {
    category: "Tools",
    icon: Wrench,
    color: "text-violet-300",
    items: [
      { name: "Git / GitHub", level: 92 },
      { name: "VS Code", level: 91 },
      { name: "Jupyter", level: 86 },
      { name: "Copilot Workflow", level: 84 }
    ]
  }
];

export const projects = [
  {
    title: "Brain Tumor Segmentation",
    category: "AI/ML",
    icon: BrainCircuit,
    image: "/images/project-brain.svg",
    description:
      "Medical imaging pipeline for tumor region segmentation with reproducible training, inference, and evaluation workflows.",
    stack: ["Python", "PyTorch", "U-Net", "MONAI", "OpenCV"],
    features: ["DICOM preprocessing", "Dice/IoU tracking", "Explainable overlays", "Batch inference"],
    challenge: "Balanced segmentation accuracy with transparent clinical review outputs.",
    metrics: "Improved validation Dice by 18% over baseline experiments.",
    github: "https://github.com/",
    demo: "#"
  },
  {
    title: "Full Stack Web App",
    category: "Full Stack",
    icon: Globe2,
    image: "/images/project-stack.svg",
    description:
      "End-to-end SaaS application with authenticated dashboards, secure APIs, analytics, and automated deployment.",
    stack: ["Next.js", "TypeScript", "Postgres", "Tailwind", "Vercel"],
    features: ["Role-based access", "Server actions", "Realtime UX", "Audit-ready forms"],
    challenge: "Kept the interface fast while moving complex workflow logic to the server.",
    metrics: "Sub-1.5s LCP on production pages after image and route optimization.",
    github: "https://github.com/",
    demo: "#"
  },
  {
    title: "AI Chatbot",
    category: "AI/ML",
    icon: Bot,
    image: "/images/project-chatbot.svg",
    description:
      "Retrieval-augmented assistant that answers domain questions from private knowledge bases with source-aware responses.",
    stack: ["LLMs", "RAG", "Vector DB", "FastAPI", "Next.js"],
    features: ["Document ingestion", "Semantic search", "Streaming responses", "Safety filters"],
    challenge: "Reduced hallucinations by grounding responses in indexed source chunks.",
    metrics: "Cut average support response drafting time by 42% in internal testing.",
    github: "https://github.com/",
    demo: "#"
  },
  {
    title: "Research Project",
    category: "Research",
    icon: FlaskConical,
    image: "/images/project-research.svg",
    description:
      "Experimental research toolkit for comparing model variants, tracking runs, and communicating results clearly.",
    stack: ["Python", "Jupyter", "Pandas", "MLflow", "LaTeX"],
    features: ["Ablation studies", "Experiment registry", "Statistical reports", "Paper-ready plots"],
    challenge: "Made iterative research reproducible without slowing down exploration.",
    metrics: "Standardized experiment logs across 30+ model runs.",
    github: "https://github.com/",
    demo: "#"
  }
];

export const timeline = [
  {
    title: "AI/ML Research",
    org: "Academic & Independent Research",
    period: "2025 - Present",
    icon: FlaskConical,
    points: ["Built deep learning experiments for vision tasks", "Documented findings with reproducible notebooks"]
  },
  {
    title: "Full Stack Development",
    org: "Freelance / Product Builds",
    period: "2024 - Present",
    icon: Code2,
    points: ["Delivered responsive dashboards and API-backed products", "Focused on accessible UI and secure backend flows"]
  },
  {
    title: "Technical Leadership",
    org: "Projects & Communities",
    period: "2023 - Present",
    icon: Trophy,
    points: ["Led project planning and review cycles", "Mentored peers on Git, TypeScript, and model evaluation"]
  },
  {
    title: "Computer Science Foundation",
    org: "Education",
    period: "Ongoing",
    icon: GraduationCap,
    points: ["Strengthened algorithms, systems, and software engineering fundamentals", "Applied theory through production-style projects"]
  }
];

export const certifications = [
  { title: "Machine Learning Specialization", issuer: "DeepLearning.AI / Coursera", icon: BrainCircuit },
  { title: "Full Stack Web Development", issuer: "Project-based certification", icon: Code2 },
  { title: "Cloud & DevOps Foundations", issuer: "Linux, CI/CD, Vercel", icon: Terminal },
  { title: "Research Methods in AI", issuer: "Academic coursework", icon: Sparkles }
];
