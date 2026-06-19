"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const resumeHighlights = ["9.33 GPA", "Full Stack", "AI Projects", "Hackathons"];

export function Resume() {
  return (
    <section id="resume" className="section-pad overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="Resume"
          title="The quick version of my developer journey."
          description="One page, plenty of building, and a few ambitious ideas still loading."
        />
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="absolute -left-20 top-16 h-52 w-52 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-20 bottom-10 h-52 w-52 rounded-full bg-accent/10 blur-3xl" />
          <Card className="relative grid gap-8 overflow-hidden p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
            <div className="absolute right-8 top-8 hidden font-mono text-xs uppercase tracking-[0.2em] text-primary/50 md:block">
              Open to opportunities
            </div>
            <div className="flex flex-col justify-between gap-8">
              <div>
                <motion.div
                  animate={{ rotate: [-4, 4, -4], y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-primary/30 bg-primary/10"
                >
                  <FileText className="h-7 w-7 text-primary" />
                </motion.div>
                <div className="mb-3 flex items-center gap-2 text-sm text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-mono">Snapshot of my work</span>
                </div>
                <h3 className="text-3xl font-semibold">Curious developer. Practical builder.</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Explore the projects, technical skills, education, and hackathon experiences shaping my journey.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {resumeHighlights.map((highlight, index) => (
                    <motion.span
                      key={highlight}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + index * 0.08 }}
                      whileHover={{ y: -3, rotate: index % 2 ? 2 : -2 }}
                      className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary"
                    >
                      {highlight}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <a href="/resume_madhu.pdf" download>
                    Download PDF <Download className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/resume_madhu.pdf" target="_blank" rel="noreferrer">
                    Open Resume <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <motion.div
              whileHover={{ y: -6, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative md:rotate-[1.5deg]"
            >
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-xl" />
              <div className="relative overflow-hidden rounded-xl border bg-background shadow-2xl">
                <div className="flex h-11 items-center justify-between border-b bg-secondary/70 px-4">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    resume_madhu.pdf
                  </span>
                </div>
                <div className="h-[440px] bg-white">
                  <iframe src="/resume_madhu.pdf#toolbar=0&view=FitH" title="Resume preview" className="h-full w-full" />
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -9, 0], rotate: [-3, 2, -3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-3 rounded-xl border bg-card px-4 py-3 shadow-xl"
              >
                <p className="font-mono text-xs text-primary">Ready to download ↓</p>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
