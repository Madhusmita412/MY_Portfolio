import { MotionDiv } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { timeline } from "@/lib/site";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-secondary/25">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on experience built through products, teamwork, and competition."
          description="My experience comes from developing full-stack and AI-assisted applications, collaborating in hackathons, and applying computer science concepts to practical problems."
        />
        <div className="mx-auto max-w-3xl">
          {timeline.map((item, index) => (
            <MotionDiv key={item.title} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} viewport={{ once: true }} className="relative border-l border-primary/25 pb-10 pl-8 last:pb-0">
              <div className="absolute -left-5 top-0 grid h-10 w-10 place-items-center rounded-full border bg-background">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="font-mono text-sm text-primary">{item.period}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted-foreground">
                {item.points.map((point) => (
                  <li key={point}>- {point}</li>
                ))}
              </ul>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
