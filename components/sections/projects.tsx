"use client";

import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/site";

const categories = ["All", "AI/ML", "Full Stack", "Research"];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(() => projects.filter((project) => filter === "All" || project.category === filter), [filter]);

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Products built around real-world problems."
          description="A selection of hackathon, full-stack, and AI projects, followed by additional engineering work."
        />
        <Tabs value={filter} onValueChange={setFilter} className="mx-auto mb-8 flex justify-center">
          <TabsList className="flex-wrap">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <motion.div key={project.title} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
              <Dialog>
                <Card className="group h-full overflow-hidden transition hover:-translate-y-1 hover:border-primary/40">
                  <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                    <Image src={project.image} alt={`${project.title} preview`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <project.icon className="h-6 w-6 text-primary" />
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {project.featured ? "Featured · " : "Additional · "}
                          {project.category}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-7 text-muted-foreground">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <DialogTrigger asChild>
                        <Button variant="secondary">Case Study</Button>
                      </DialogTrigger>
                      {project.github ? (
                        <Button asChild variant="outline">
                          <a href={project.github} target="_blank" rel="noreferrer">
                            <Github className="h-4 w-4" /> GitHub
                          </a>
                        </Button>
                      ) : null}
                      {project.demo ? (
                        <Button asChild variant="ghost">
                          <a href={project.demo} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-4 w-4" /> Demo
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Card>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{project.title}</DialogTitle>
                    <DialogDescription>{project.description}</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-5">
                    <div>
                      <h4 className="mb-2 font-semibold">Features</h4>
                      <ul className="grid gap-2 text-sm text-muted-foreground">
                        {project.features.map((feature) => (
                          <li key={feature}>- {feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg border p-4">
                        <h4 className="font-semibold">Challenge Solved</h4>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.challenge}</p>
                      </div>
                      <div className="rounded-lg border p-4">
                        <h4 className="font-semibold">Outcome</h4>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.outcome}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
