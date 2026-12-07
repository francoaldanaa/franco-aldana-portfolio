import { SectionReveal } from "@/components/section-reveal";
import { links } from "@/config/site";

export function ContactSection() {
  return (
    <SectionReveal className="py-20 md:py-28">
      <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-caption)]">
        Contact
      </p>
      <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight text-[var(--ink-primary)] md:text-4xl">
        Let’s build the next product surface together
      </h2>
      <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
        Open to roles, collaboration, and conversations about native iOS product
        work.
      </p>

      <a
        href={links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-10"
      >
        LinkedIn
      </a>

      <p className="mt-5 text-sm text-[var(--ink-muted)]">
        Résumé available via LinkedIn. Message me!
      </p>
    </SectionReveal>
  );
}
