import { experiences } from "@/lib/data";
import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";

export default function Experience() {
  const items = experiences.map((e) => ({
    title: e.role,
    subtitle: e.organization,
    period: e.period,
    bullets: e.bullets,
  }));

  return (
    <Section id="experience" title="Experience">
      <Timeline items={items} />
    </Section>
  );
}
