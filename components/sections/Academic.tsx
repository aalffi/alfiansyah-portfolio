import { academic } from "@/lib/data";
import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";

export default function Academic() {
  const items = academic.map((a) => ({
    title: a.institution,
    subtitle: a.degree,
    period: a.period,
    description: a.details,
  }));

  return (
    <Section id="academic" title="Academic Background" className="bg-subtle">
      <Timeline items={items} />
    </Section>
  );
}
