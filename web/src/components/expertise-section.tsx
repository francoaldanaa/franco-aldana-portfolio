import { SectionReveal } from "@/components/section-reveal";
import { skillCategories } from "@/config/skills";

export function ExpertiseSection() {
  return (
    <SectionReveal className="py-16 md:py-20">
      <ExpertisePanel />
    </SectionReveal>
  );
}

function ExpertisePanel() {
  return (
    <div className="rounded-2xl border border-[var(--rule-inner)] bg-[var(--panel-bg)] p-8 md:p-10">
      <h2 className="text-2xl font-medium tracking-tight text-[var(--ink-primary)]">
        Engineering expertise
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-[var(--ink-secondary)]">
        Capabilities grouped by how they show up in production iOS work — not a
        logo wall.
      </p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-[13px] font-medium text-[var(--ink-primary)]">
              {category.title}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink-muted)]">
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}