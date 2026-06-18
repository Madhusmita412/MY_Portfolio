import type { LucideIcon } from "lucide-react";

export type Project = {
  title: string;
  category: string;
  featured: boolean;
  icon: LucideIcon;
  image: string;
  description: string;
  stack: string[];
  features: string[];
  challenge: string;
  outcome: string;
  github?: string;
  demo?: string;
};
