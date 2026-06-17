import { MotionDiv } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { certifications } from "@/lib/site";

export function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="container">
        <SectionHeading eyebrow="Certifications" title="Continuous learning with a builder's bias." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <MotionDiv key={cert.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} viewport={{ once: true }}>
              <Card className="h-full p-5 transition hover:-translate-y-1 hover:border-primary/40">
                <cert.icon className="mb-5 h-7 w-7 text-primary" />
                <h3 className="font-semibold">{cert.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{cert.issuer}</p>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
