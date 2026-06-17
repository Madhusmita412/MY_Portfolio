import { MotionDiv, MotionSection } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { skills } from "@/lib/site";

export function Skills() {
  return (
    <MotionSection id="skills" className="section-pad bg-secondary/25" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }}>
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A practical toolkit for modern AI products."
          description="Balanced across frontend craft, backend architecture, ML experimentation, deployment, and collaborative developer workflows."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, index) => (
            <MotionDiv key={group.category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} viewport={{ once: true }}>
              <Card className="h-full p-6 transition hover:-translate-y-1 hover:shadow-glow">
                <div className="mb-6 flex items-center gap-3">
                  <group.icon className={`h-7 w-7 ${group.color}`} />
                  <h3 className="text-xl font-semibold">{group.category}</h3>
                </div>
                <div className="space-y-5">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} />
                    </div>
                  ))}
                </div>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
