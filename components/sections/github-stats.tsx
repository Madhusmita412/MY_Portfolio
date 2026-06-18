import Image from "next/image";
import { Github } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

export function GithubStats() {
  const username = siteConfig.githubUsername;

  return (
    <section id="github" className="section-pad bg-secondary/25">
      <div className="container">
        <SectionHeading
          eyebrow="GitHub"
          title="My live GitHub activity and language footprint."
          description={`Public repository statistics and contribution activity for @${username}, updated directly from GitHub.`}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <Github className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Stats</h3>
            </div>
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&hide_border=true&title_color=67e8f9&text_color=cbd5e1&icon_color=f59e0b`}
              alt="GitHub stats"
              width={720}
              height={320}
              className="h-auto w-full"
              unoptimized
            />
          </Card>
          <Card className="p-5">
            <h3 className="mb-4 font-semibold">Most Used Languages</h3>
            <Image
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&hide_border=true&title_color=67e8f9&text_color=cbd5e1`}
              alt="Most used GitHub languages"
              width={720}
              height={320}
              className="h-auto w-full"
              unoptimized
            />
          </Card>
          <Card className="p-5 lg:col-span-2">
            <h3 className="mb-4 font-semibold">Contribution Graph</h3>
            <Image
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=react-dark&hide_border=true&area=true&bg_color=00000000&color=cbd5e1&line=22d3ee&point=f59e0b`}
              alt="GitHub contribution graph"
              width={1200}
              height={360}
              className="h-auto w-full"
              unoptimized
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
