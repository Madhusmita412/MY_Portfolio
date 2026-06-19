import { Check, Sparkles } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { timeline } from "@/lib/site";

export function Experience() {
  return (
    <section id="experience" className="section-pad relative overflow-hidden bg-secondary/20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8rem] top-24 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-16 right-[-6rem] h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.18)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.18)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />
      </div>

      <div className="container relative">
        <SectionHeading
          eyebrow="Experience"
          title="A journey shaped by building, learning, and shipping."
          description="My experience comes from developing full-stack and AI-assisted applications, collaborating in hackathons, and applying computer science concepts to practical problems."
        />

        <div className="mx-auto mb-12 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-primary/15 bg-card/70 shadow-[0_20px_70px_-35px_hsl(var(--primary)/0.45)] backdrop-blur md:grid-cols-4">
          {[
            ["2024", "Journey started"],
            ["9.33", "Current GPA"],
            ["4", "Competition honors"],
            ["2028", "Expected graduation"]
          ].map(([value, label], index) => (
            <div
              key={label}
              className="relative px-5 py-5 text-center after:absolute after:right-0 after:top-1/4 after:h-1/2 after:w-px after:bg-border last:after:hidden"
            >
              <p className="text-2xl font-semibold tracking-tight text-foreground">{value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
              {index === 1 ? <span className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" /> : null}
            </div>
          ))}
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-12 left-[11.95rem] top-12 hidden w-px bg-gradient-to-b from-primary/0 via-primary/45 to-primary/0 md:block" />

          {timeline.map((item, index) => (
            <MotionDiv
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.09, duration: 0.5, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative mb-7 grid md:grid-cols-[10.5rem_3rem_1fr] md:items-start"
            >
              <div className="hidden pt-7 text-right md:block">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary">
                  {item.period}
                </span>
              </div>

              <div className="relative z-10 hidden justify-center pt-5 md:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-background text-primary shadow-[0_0_0_6px_hsl(var(--background)),0_0_28px_hsl(var(--primary)/0.18)] transition duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="h-4.5 w-4.5" />
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/85 p-5 shadow-[0_18px_50px_-35px_rgba(0,0,0,0.8)] backdrop-blur transition duration-300 group-hover:-translate-y-1 group-hover:border-primary/35 group-hover:shadow-[0_24px_65px_-35px_hsl(var(--primary)/0.35)] sm:p-7">
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[5rem] bg-gradient-to-bl from-primary/10 to-transparent transition duration-300 group-hover:from-primary/20" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between gap-4 md:hidden">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">
                      {item.period}
                    </span>
                    <div className="grid h-9 w-9 place-items-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <item.icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-primary">
                        <Sparkles className="h-3.5 w-3.5" />
                        Milestone {String(index + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground">{item.org}</p>
                    </div>
                    <span className="hidden font-mono text-4xl font-semibold text-primary/[0.07] sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <ul className="mt-6 grid gap-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
