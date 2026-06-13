import {
  Code,
  Server,
  Cloud,
  Wrench,
  Coffee,
  FileCode,
  Globe,
  Brain,
  GitBranch,
  Terminal,
  FileSpreadsheet,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { techStack } from "@/lib/data";
import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";

const categoryIcons: Record<string, LucideIcon> = {
  "Languages & Web": Code,
  "Backend & Frameworks": Server,
  "Cloud & Data/AI Tools": Cloud,
  Tools: Wrench,
};

const skillIcons: Record<string, LucideIcon> = {
  Java: Coffee,
  JavaScript: FileCode,
  TypeScript: FileCode,
  HTML: FileCode,
  CSS: FileCode,
  Express: Server,
  Hapi: Server,
  "REST API": Globe,
  "Google Cloud Platform": Cloud,
  "Cloud Run": Cloud,
  "App Engine": Cloud,
  "ML Model Integration": Brain,
  "Git/GitHub": GitBranch,
  "VS Code": Terminal,
  "Microsoft Office": FileSpreadsheet,
  Canva: Palette,
};

export default function TechStackSection() {
  return (
    <Section id="tech-stack" title="Tech Stack" className="bg-subtle">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {Object.entries(techStack).map(([category, skills]) => {
          const CategoryIcon = categoryIcons[category] ?? Code;
          return (
            <div
              key={category}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-primary">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <CategoryIcon size={16} aria-hidden />
                </span>
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const SkillIcon = skillIcons[skill];
                  return (
                    <Badge key={skill} variant="neutral">
                      {SkillIcon && (
                        <SkillIcon size={12} aria-hidden className="opacity-70" />
                      )}
                      {skill}
                    </Badge>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
