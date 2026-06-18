import Image from "next/image";
import { Brain, GraduationCap, Route, Sparkles } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

const highlights = [
  { title: "Education", text: "Computer science foundations with applied AI, software engineering, and research practice.", icon: GraduationCap },
  { title: "Career Goal", text: "Build production-grade intelligent systems that are useful, measurable, and humane.", icon: Route },
  { title: "Technical Interests", text: "Computer vision, LLM products, backend systems, DX, and evaluation-led development.", icon: Brain },
  { title: "Developer Journey", text: "From experiments and prototypes to polished applications with reliable delivery workflows.", icon: Sparkles }
];

export function About() {
  return (
    <MotionSection id="about" className="section-pad" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }}>
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="A developer passionate about technology, creativity, and innovation."
          description="I enjoy transforming ideas into meaningful digital experiences through software development, thoughtful design, and problem solving. From building web applications to creating intuitive user experiences, I love turning complex challenges into simple and effective solutions."
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="glass overflow-hidden p-6">
            <div className="aspect-square rounded-lg border bg-gradient-to-br from-primary/25 via-secondary to-accent/20 p-1">
              <div className="relative h-full overflow-hidden rounded-md bg-background/85">
                <Image
                  src="/images/profile-photo.png"
                  alt="Madhusmita Choudhary"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <MotionDiv
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 transition hover:-translate-y-1 hover:border-primary/40">
                  <item.icon className="mb-5 h-7 w-7 text-primary" />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                </Card>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
