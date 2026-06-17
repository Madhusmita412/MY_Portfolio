import type { LucideIcon } from "lucide-react";

export type Project = {
  title: string;
  category: string;
  icon: LucideIcon;
  image: string;
  description: string;
  stack: string[];
  features: string[];
  challenge: string;
  metrics: string;
  github: string;
  demo: string;
};
