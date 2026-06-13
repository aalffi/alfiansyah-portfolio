interface SectionProps {
  id: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="max-w-5xl mx-auto px-6">
        {title && (
          <div className="mb-12">
            <span
              aria-hidden
              className="mb-4 block h-1 w-10 rounded-full bg-accent"
            />
            <h2 className="text-2xl font-semibold tracking-tight text-primary md:text-3xl">
              {title}
            </h2>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
