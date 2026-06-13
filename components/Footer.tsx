import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js
          &amp; Tailwind.
        </p>
      </div>
    </footer>
  );
}
