import type { LucideIcon } from "lucide-react";
import {
  Gauge,
  Layers,
  LayoutTemplate,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { SectionReveal } from "@/components/section-reveal";
import {
  skillCategories,
  type SkillCategoryId,
} from "@/config/skills";

const categoryIcons: Record<SkillCategoryId, LucideIcon> = {
  "native-ios": Smartphone,
  architecture: Layers,
  "ui-ux": LayoutTemplate,
  performance: Gauge,
  quality: ShieldCheck,
  ai: Sparkles,
};

export function ExpertiseSection() {
  return (
    <SectionReveal className="py-8 md:py-20">
      <ExpertisePanel />
    </SectionReveal>
  );
}

function ExpertisePanel() {
  return (
    <div className="rounded-2xl border border-[var(--rule-inner)] bg-[var(--panel-bg)] p-5 sm:p-8 md:p-10">
      <h2 className="text-2xl font-medium tracking-tight text-[var(--ink-primary)]">
        Engineering expertise
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-[var(--ink-secondary)]">
        Native iOS engineering first — architecture, performance, and product
        craft. AI-assisted workflows accelerate exploration and delivery while I
        retain ownership of decisions and quality.
      </p>
      <div className="mt-8 grid gap-7 sm:grid-cols-2 md:mt-10 md:gap-8">
        {skillCategories.map((category) => {
          const Icon = categoryIcons[category.id];
          return (
            <div key={category.id}>
              <h3 className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ink-primary)]">
                <Icon
                  aria-hidden
                  className="size-5 shrink-0 text-[var(--ink-primary)]"
                  strokeWidth={1.5}
                />
                <span>{category.title}</span>
              </h3>
              <ul className="mt-3 space-y-1.5 pl-[30px] text-sm text-[var(--ink-muted)]">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
