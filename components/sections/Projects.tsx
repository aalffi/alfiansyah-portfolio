import Image from "next/image";
import { ArrowUpRight, Code } from "lucide-react";
import { projects } from "@/lib/data";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.title}
            className="group flex flex-col overflow-hidden p-0 hover:border-accent/40"
          >
            <div className="relative aspect-video overflow-hidden bg-subtle">
              <Image
                src={project.image}
                alt={project.title}
                width={600}
                height={340}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {project.category && (
                <span className="absolute left-3 top-3 rounded-md bg-base/85 px-2 py-1 text-xs font-medium text-primary shadow-sm backdrop-blur">
                  {project.category}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-primary">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
              {(project.live || project.repo) && (
                <div className="mt-auto flex items-center gap-4 border-t border-border pt-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      Live Demo
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-primary"
                    >
                      <Code size={14} />
                      Source
                    </a>
                  )}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
