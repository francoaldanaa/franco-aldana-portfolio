import { SectionReveal } from "@/components/section-reveal";
import { links, site } from "@/config/site";

export function ContactSection() {
  return (
    <SectionReveal className="py-12 md:py-28">
      {/* Source is 275×275 — keep display ≤ that to avoid pixelation. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/franco_aldana.jpeg"
        alt={site.name}
        width={275}
        height={275}
        className="size-24 rounded-full object-cover object-center md:size-28"
        decoding="async"
      />

      <p className="mt-8 text-[11px] font-medium uppercase tracking-widest text-[var(--ink-caption)]">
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
