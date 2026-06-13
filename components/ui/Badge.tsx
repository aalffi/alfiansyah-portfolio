interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "neutral";
  className?: string;
}

export default function Badge({ children, variant = "accent", className = "" }: BadgeProps) {
  const base = "rounded-full text-sm px-3 py-1 inline-flex items-center gap-1";
  const variants = {
    accent: "bg-accent-soft text-accent",
    neutral: "bg-subtle text-muted",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>{children}</span>
  );
}
