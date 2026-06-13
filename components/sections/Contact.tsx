import { Mail, Globe, MessageCircle } from "lucide-react";
import { contact } from "@/lib/data";
import Section from "@/components/ui/Section";

export default function Contact() {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-3 bg-surface border border-border rounded-2xl px-6 py-4 text-body hover:border-accent hover:text-accent transition-all duration-200"
        >
          <Mail size={20} />
          <div className="text-left">
            <p className="text-sm font-medium">Email</p>
            <p className="text-xs text-muted">{contact.email}</p>
          </div>
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-surface border border-border rounded-2xl px-6 py-4 text-body hover:border-accent hover:text-accent transition-all duration-200"
        >
          <Globe size={20} />
          <div className="text-left">
            <p className="text-sm font-medium">LinkedIn</p>
            <p className="text-xs text-muted">linkedin.com/in/fachrudin-nur-alfiansyah</p>
          </div>
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-surface border border-border rounded-2xl px-6 py-4 text-body hover:border-accent hover:text-accent transition-all duration-200"
        >
          <MessageCircle size={20} />
          <div className="text-left">
            <p className="text-sm font-medium">WhatsApp</p>
            <p className="text-xs text-muted">+62 851-5514-8894</p>
          </div>
        </a>
      </div>
    </Section>
  );
}
