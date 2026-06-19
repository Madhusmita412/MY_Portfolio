import {
  Bot,
  Braces,
  BrainCircuit,
  Bug,
  Cloud,
  Code2,
  Database,
  FilePenLine,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Network,
  Route,
  Server,
  ShieldCheck,
  Trophy,
  Wrench
} from "lucide-react";
import type { Project } from "@/types/project";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_OWNER_NAME || "Madhusmita Choudhary",
  title: "AI/ML Engineer, Full Stack Developer & Research Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "madhusmitachoudhary759@gmail.com",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Madhusmita412",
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
  {
    label: "GitHub",
    href: `https://github.com/${siteConfig.githubUsername}`,
    icon: Github,
    className: "border-violet-400/30 bg-violet-500/10 text-violet-300 hover:border-violet-300 hover:bg-violet-500 hover:text-white hover:shadow-violet-500/25"
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/madhusmita-choudhary",
    icon: Linkedin,
    className: "border-sky-400/30 bg-sky-500/10 text-sky-300 hover:border-sky-300 hover:bg-sky-500 hover:text-white hover:shadow-sky-500/25"
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    className: "border-rose-400/30 bg-rose-500/10 text-rose-300 hover:border-rose-300 hover:bg-gradient-to-br hover:from-rose-500 hover:to-amber-400 hover:text-white hover:shadow-rose-500/25"
  }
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

export const projects: Project[] = [
  {
    title: "Krushi Scan",
    category: "AI/ML",
    featured: true,
    icon: BrainCircuit,
    image: "/images/project-krushi.svg",
    description:
      "A responsive agriculture dashboard combining live field telemetry with AI-assisted crop disease detection.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Recharts"],
    features: ["IoT sensor visualizations", "Crop image upload", "Confidence scoring", "Responsive dashboard"],
    challenge: "Presented soil moisture, temperature, humidity, and disease insights in one clear interface.",
    outcome: "Improved UI performance by over 30% and achieved 85–90% crop disease prediction accuracy.",
    github: "https://github.com/Madhusmita412/krushi"
  },
  {
    title: "Wellnest",
    category: "AI/ML",
    featured: true,
    icon: Bot,
    image: "/images/project-wellnest.svg",
    description:
      "A secure mental health support platform with AI assistance, emotion-aware features, and personal wellness tracking.",
    stack: ["JavaScript", "Python", "HTML", "CSS", "REST APIs"],
    features: ["AI chatbot", "Facial emotion recognition", "Journaling and mood insights", "Sleep tracking and daily check-ins"],
    challenge: "Brought multiple sensitive wellness tools into a cohesive, supportive user experience.",
    outcome: "Delivered a full-stack experience connecting personalized check-ins with AI-assisted support.",
    github: "https://github.com/Madhusmita412/WELLNEST"
  },
  {
    title: "Planexa",
    category: "Full Stack",
    featured: true,
    icon: Globe2,
    image: "/images/project-planexa.svg",
    description:
      "A project management application designed for structured team collaboration, time tracking, and administrative oversight.",
    stack: ["TypeScript", "React", "Node.js", "MySQL"],
    features: ["Timesheet tracking", "Role-based collaboration", "Admin approval workflows", "Project dashboards"],
    challenge: "Modeled permissions and approval states without making everyday project work cumbersome.",
    outcome: "Created a centralized workflow for teams, timesheets, projects, and administrative approvals.",
    github: "https://github.com/Madhusmita412/PLANEXA"
  },
  {
    title: "Costra",
    category: "Full Stack",
    featured: true,
    icon: Database,
    image: "/images/project-costra.svg",
    description:
      "An expense management platform for secure financial operations and structured, multi-level approvals.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    features: ["Expense submission", "Multi-level approvals", "Secure backend services", "Financial workflow tracking"],
    challenge: "Kept approval logic reliable and traceable across multiple authorization levels.",
    outcome: "Built a scalable foundation for controlled expense review and financial operations.",
    github: "https://github.com/Madhusmita412/COSTRA"
  },
  {
    title: "ai-multi-hazard-monitoring",
    category: "AI/ML",
    featured: false,
    icon: ShieldCheck,
    image: "/images/project-hazard.svg",
    description:
      "An AI-powered monitoring platform that detects multiple hazards and presents timely alerts through a unified dashboard.",
    stack: ["Python", "AI/ML", "Computer Vision", "Real-time Alerts", "Dashboard"],
    features: ["Multi-hazard detection", "Live monitoring", "Risk classification", "Emergency alerts"],
    challenge: "Combined signals from different hazard types into one clear and responsive monitoring workflow.",
    outcome: "Created a centralized system for faster hazard awareness and informed emergency response."
  },
  {
    title: "CampusMapProject",
    category: "Full Stack",
    featured: false,
    icon: Globe2,
    image: "/images/project-campus-map.svg",
    description:
      "An interactive campus navigation application that helps students and visitors find buildings, services, and routes.",
    stack: ["JavaScript", "HTML", "CSS", "Maps", "Responsive UI"],
    features: ["Interactive campus map", "Location search", "Building information", "Route guidance"],
    challenge: "Organized campus locations and navigation details into an interface that remains simple on any device.",
    outcome: "Made campus discovery faster and more accessible for students, staff, and visitors."
  },
  {
    title: "election voice assistance",
    category: "AI/ML",
    featured: false,
    icon: Bot,
    image: "/images/project-election-voice.svg",
    description:
      "A voice-enabled election assistant designed to make voting information easier to access through spoken interaction.",
    stack: ["Python", "Speech Recognition", "Text to Speech", "NLP", "Accessibility"],
    features: ["Voice commands", "Spoken responses", "Election guidance", "Accessible interaction"],
    challenge: "Turned election information into a clear conversational experience for users with different accessibility needs.",
    outcome: "Built an inclusive assistant that simplifies access to essential voting and election information."
  }
];

export const timeline = [
  {
    title: "Frontend & Full-Stack Developer",
    org: "Academic and Hackathon Projects",
    period: "2025 - Present",
    icon: Code2,
    points: [
      "Built responsive applications including Krushi Scan, Planexa, Wellnest, and Costra using React, Next.js, TypeScript, Node.js, and MySQL",
      "Developed dashboards, role-based workflows, REST API integrations, and data-driven interfaces with a focus on usability"
    ]
  },
  {
    title: "AI-Integrated Application Developer",
    org: "Krushi Scan and Wellnest",
    period: "2025 - Present",
    icon: BrainCircuit,
    points: [
      "Integrated crop disease detection with image upload and confidence scoring, achieving 85–90% prediction accuracy",
      "Created AI chatbot and facial emotion recognition features for a mental health support application"
    ]
  },
  {
    title: "Hackathon Finalist & Team Collaborator",
    org: "National and University-Level Competitions",
    period: "2025 - 2026",
    icon: Trophy,
    points: [
      "Reached finalist stages at Inceptrix 1.0, IIT Gandhinagar ODOO Hackathon, and the AVM-IIITM Hackathon",
      "Selected for the Smart India Hackathon 2025 college-level final round and collaborated under tight development timelines"
    ]
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    org: "JAIN (Deemed-to-be University), Bengaluru",
    period: "2024 - 2028",
    icon: GraduationCap,
    points: [
      "Maintaining a 9.33 GPA while building foundations in software engineering, databases, algorithms, and computer networks",
      "Expected to graduate in June 2028"
    ]
  }
];

export const certifications = [
  {
    title: "Introduction to Technical Writing",
    issuer: "Board Infinity",
    icon: FilePenLine
  },
  {
    title: "Networking Foundations: Networking Basics",
    issuer: "Kevin Wallace",
    icon: Network
  },
  {
    title: "Learning Regular Expressions",
    issuer: "LinkedIn Learning",
    icon: Braces
  },
  {
    title: "Cloud Computing Basics (Cloud 101)",
    issuer: "LearnQuest · Coursera",
    icon: Cloud
  },
  {
    title: "Computer Networks Course: Master Computer Networking",
    issuer: "Scaler",
    icon: Network
  },
  {
    title: "Algorithms on Graphs",
    issuer: "University of California San Diego",
    icon: Route
  },
  {
    title: "Software Testing for Developers",
    issuer: "Codio",
    icon: Bug
  }
];
