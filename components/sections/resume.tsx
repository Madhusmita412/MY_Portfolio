import { Download, FileText } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Resume() {
  return (
    <section id="resume" className="section-pad">
      <div className="container">
        <SectionHeading eyebrow="Resume" title="A concise overview of skills, projects, and experience." />
        <Card className="mx-auto grid max-w-4xl gap-6 p-6 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <FileText className="mb-5 h-9 w-9 text-primary" />
              <h3 className="text-2xl font-semibold">Resume Preview</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Download the latest PDF resume for recruiter screens, internship applications, and research opportunities.
              </p>
            </div>
            <Button asChild className="w-fit">
              <a href="/resume_madhu.pdf" download>
                Download PDF <Download className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="h-[480px] overflow-hidden rounded-lg border bg-secondary">
            <iframe src="/resume_madhu.pdf#toolbar=0" title="Resume preview" className="h-full w-full" />
          </div>
        </Card>
      </div>
    </section>
  );
}
