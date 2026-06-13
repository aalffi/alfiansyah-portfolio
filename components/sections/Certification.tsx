import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";
import Section from "@/components/ui/Section";

export default function Certification() {
  return (
    <Section id="certification" title="Certification" className="bg-subtle">
      <ul>
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="group -mx-4 flex flex-col gap-3 rounded-xl border-b border-border px-4 py-4 transition-colors last:border-b-0 hover:bg-surface sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                <Award size={16} aria-hidden />
              </span>
              <div>
                <p className="font-medium text-primary">{cert.name}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {cert.year}
                </p>
              </div>
            </div>
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 self-start text-sm font-medium text-accent transition-colors hover:text-accent-hover sm:self-auto"
            >
              Show Credential
              <ExternalLink
                size={12}
                className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
