import { Award, CheckCircle2 } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/lib/site";

export function Certifications() {
  return (
    <section id="certifications" className="section-pad relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.06] blur-[110px]" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that strengthen the fundamentals."
          description="Focused learning across cloud computing, networks, algorithms, software testing, technical communication, and developer tooling."
        />

        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <MotionDiv
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className={index === certifications.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <article className="group relative h-full min-h-64 overflow-hidden rounded-2xl border border-border/80 bg-card/80 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_24px_60px_-32px_hsl(var(--primary)/0.42)]">
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full border border-primary/10 transition duration-500 group-hover:scale-125 group-hover:bg-primary/[0.05]" />
                <div className="absolute right-5 top-5 font-mono text-xs text-muted-foreground/45">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="relative grid h-12 w-12 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition duration-300 group-hover:rotate-3 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground">
                      <cert.icon className="h-5 w-5" />
                    </div>
                    <Award className="mr-7 h-5 w-5 text-accent/70" />
                  </div>

                  <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Course certificate
                  </p>
                  <h3 className="text-lg font-semibold leading-snug tracking-tight">{cert.title}</h3>

                  <div className="mt-auto pt-7">
                    <div className="mb-4 h-px bg-gradient-to-r from-primary/40 via-border to-transparent" />
                    <p className="text-sm leading-6 text-muted-foreground">
                      Issued by <span className="font-medium text-foreground/80">{cert.issuer}</span>
                    </p>
                  </div>
                </div>
              </article>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
