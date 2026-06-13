import Image from "next/image";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { profile, type ProfilePhotoRounded } from "@/lib/data";
import Section from "@/components/ui/Section";

const ROUNDED_CLASS: Record<ProfilePhotoRounded, string> = {
  full: "rounded-full",
  "3xl": "rounded-3xl",
  "2xl": "rounded-2xl",
  xl: "rounded-xl",
  lg: "rounded-lg",
  none: "",
};

export default function About() {
  return (
    <Section
      id="about"
      className="relative overflow-hidden !pt-28 md:!pt-36 !pb-12 md:!pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[560px] w-[560px] rounded-full bg-accent-soft/50 blur-3xl" />
      </div>

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.status}
          </div>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-primary md:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-body md:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2">
            <span className="font-mono text-xs text-muted">Quick stack</span>
            {profile.highlights.map((tech, i) => (
              <span key={tech} className="inline-flex items-center gap-x-2">
                <span className="rounded-md bg-subtle px-2 py-1 font-mono text-xs text-body">
                  {tech}
                </span>
                {i < profile.highlights.length - 1 && (
                  <span className="font-mono text-xs text-muted">·</span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
            >
              Get in touch
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-body transition-colors duration-200 hover:text-accent"
            >
              View projects
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPin size={14} />
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="relative mx-auto shrink-0 justify-self-center md:mx-0 md:justify-self-end">
          <div
            aria-hidden
            className="absolute -inset-2 rounded-2xl bg-accent/20 blur-2xl"
          />
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            sizes={profile.photo.sizes}
            className={`relative h-48 w-[137px] ${ROUNDED_CLASS[profile.photo.rounded]} object-cover ring-2 ring-accent/30 md:h-72 md:w-[206px]`}
            priority={profile.photo.priority}
          />
        </div>
      </div>
    </Section>
  );
}
