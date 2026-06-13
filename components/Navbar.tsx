"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrollSpy } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Academic", href: "#academic" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Certification", href: "#certification" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(navLinks.map((l) => l.href.slice(1)));

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-base/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#about"
          className="flex items-center gap-2 font-semibold tracking-tight text-primary"
          aria-label="Fachrudin Nur Alfiansyah — back to top"
        >
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-xs text-accent">
            FNA
          </span>
          <span>Alfiansyah</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm transition-colors duration-200",
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:text-primary"
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="p-2 text-muted transition-colors hover:text-primary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden transition-all duration-200 ease-out md:hidden",
          open
            ? "max-h-96 border-t border-border opacity-100"
            : "max-h-0 border-t border-transparent opacity-0"
        )}
      >
        <ul className="space-y-1 px-6 py-4">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm transition-colors duration-200",
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-subtle hover:text-primary"
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
