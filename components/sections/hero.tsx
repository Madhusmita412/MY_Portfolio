"use client";

import Image from "next/image";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { siteConfig, socials } from "@/lib/site";
import { cn } from "@/lib/utils";

const roles = ["AI/ML Engineer", "Full Stack Developer", "Research Engineer"];

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-16">
      <Image
        src="/images/hero-ai-workspace.png"
        alt="Abstract AI engineering workspace"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40 dark:opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/76 to-background" />
      <div className="container relative z-10 grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Building intelligent, reliable software
          </p>
          <h1 className="text-balance text-5xl font-semibold tracking-normal sm:text-7xl lg:text-8xl">
            {siteConfig.name}
          </h1>
          <div className="mt-6 h-10 overflow-hidden font-mono text-lg text-primary sm:text-2xl">
            <motion.div animate={{ y: ["0%", "-33.3%", "-66.6%", "0%"] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              {roles.map((role) => (
                <div key={role} className="h-10">
                  {role}
                </div>
              ))}
            </motion.div>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            I design and build polished full-stack products, machine learning systems, and research workflows that turn complex ideas into dependable user experiences.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/resume_madhu.pdf" download>
                Download Resume <Download className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <TooltipProvider>
            <div className="mt-8 flex items-center gap-3">
              {socials.map((social) => (
                <Tooltip key={social.label}>
                  <TooltipTrigger asChild>
                    <a
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-xl border backdrop-blur transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg",
                        social.className
                      )}
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{social.label}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-primary/15 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-primary/30 bg-background/60 p-2 shadow-2xl shadow-primary/10">
            <div className="relative h-full overflow-hidden rounded-[1.55rem]">
              <Image
                src="/images/hero-portrait.jpg"
                alt="Madhusmita Choudhary"
                fill
                priority
                sizes="(min-width: 1024px) 36vw, 90vw"
                className="object-cover object-[center_38%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
        <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground md:block" aria-label="Scroll to about section">
          <ArrowDown className="h-6 w-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
