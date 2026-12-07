"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { projects } from "@/config/projects";

type SectionItem = {
  id: string;
  label: string;
};

export function SectionWheel() {
  const sections = useMemo<SectionItem[]>(
    () => [
      { id: "top", label: "Intro" },
      { id: "work", label: "About" },
      ...projects.map((project) => ({
        id: project.id,
        label:
          project.id === "mercadopago" ? "Mercado Pago" : project.company,
      })),
      { id: "about", label: "Experience" },
      { id: "expertise", label: "Expertise" },
      { id: "contact", label: "Contact" },
    ],
    [],
  );

  const [activeId, setActiveId] = useState(sections[0]?.id ?? "top");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId = activeId;
        let bestRatio = -1;
        for (const section of sections) {
          const ratio = ratios.get(section.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = section.id;
          }
        }

        if (bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        threshold: [0.2, 0.35, 0.5, 0.65, 0.8],
        rootMargin: "-12% 0px -12% 0px",
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
    // activeId intentionally omitted — observer only needs section list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections]);

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === activeId),
  );

  const goTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setActiveId(id);
  }, []);

  const goPrev = useCallback(() => {
    const prev = sections[activeIndex - 1];
    if (prev) goTo(prev.id);
  }, [activeIndex, goTo, sections]);

  const goNext = useCallback(() => {
    const next = sections[activeIndex + 1];
    if (next) goTo(next.id);
  }, [activeIndex, goTo, sections]);

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < sections.length - 1;

  return (
    <nav
      aria-label="Section navigation"
      className="pointer-events-none fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:right-5 md:flex lg:right-6"
    >
      <button
        type="button"
        onClick={goPrev}
        disabled={!canPrev}
        className="pointer-events-auto flex size-8 items-center justify-center rounded-full border border-[var(--rule-inner)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] text-[var(--ink-secondary)] backdrop-blur-md transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] disabled:pointer-events-none disabled:opacity-30"
        aria-label="Previous section"
      >
        <ChevronUp className="size-4" strokeWidth={1.5} />
      </button>

      <ul className="pointer-events-auto flex flex-col items-center gap-2.5 rounded-full border border-[var(--rule-inner)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-2.5 py-3 backdrop-blur-md">
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li
              key={section.id}
              className="group relative flex w-full items-center justify-center"
            >
              <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md bg-[var(--ink-primary)] px-2 py-1 text-[11px] font-medium text-[var(--bg)] opacity-0 transition duration-200 group-hover:opacity-100">
                {section.label}
              </span>
              <button
                type="button"
                onClick={() => goTo(section.id)}
                className="flex size-4 items-center justify-center"
                aria-label={`Go to ${section.label}`}
                aria-current={active ? "true" : undefined}
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? "size-2.5 bg-[var(--ink-primary)]"
                      : "size-1.5 bg-[var(--ink-caption)] group-hover:bg-[var(--ink-secondary)]"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={goNext}
        disabled={!canNext}
        className="pointer-events-auto flex size-8 items-center justify-center rounded-full border border-[var(--rule-inner)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] text-[var(--ink-secondary)] backdrop-blur-md transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] disabled:pointer-events-none disabled:opacity-30"
        aria-label="Next section"
      >
        <ChevronDown className="size-4" strokeWidth={1.5} />
      </button>
    </nav>
  );
}
