import { Check } from "lucide-react";

interface TimelineItem {
  title: string;
  subtitle?: string;
  period: string;
  description?: string;
  bullets?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
      <div className="space-y-10">
        {items.map((item, index) => (
          <div key={index} className="relative pl-10">
            <div className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-base ring-2 ring-accent" />
            <div>
              <h3 className="font-semibold text-primary">{item.title}</h3>
              {item.subtitle && (
                <p className="mt-0.5 text-sm text-muted">{item.subtitle}</p>
              )}
              <p className="mt-1.5 font-mono text-xs text-muted">
                {item.period}
              </p>
              {item.description && (
                <p className="mt-2 leading-relaxed text-body">
                  {item.description}
                </p>
              )}
              {item.bullets && (
                <ul className="mt-3 space-y-2 text-sm text-body">
                  {item.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5">
                      <Check
                        size={14}
                        className="mt-1 shrink-0 text-accent"
                        aria-hidden
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
