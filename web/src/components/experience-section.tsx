import { SectionReveal } from "@/components/section-reveal";
import { experience } from "@/config/projects";

export function ExperienceSection() {
  return (
    <SectionReveal className="py-8 md:py-20">
      <h2 className="text-2xl font-medium tracking-tight text-[var(--ink-primary)]">
        Experience & education
      </h2>
      <p className="mt-3 max-w-xl text-sm text-[var(--ink-muted)]">
        A concise snapshot — full history lives on LinkedIn.
      </p>

      {/* Mobile: stacked cards */}
      <div className="mt-8 space-y-4 md:hidden">
        {experience.map((item) => (
          <article
            key={`${item.organization}-${item.role}-${item.period}`}
            className="rounded-xl border border-[var(--rule-inner)] bg-[var(--well-bg)] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-medium text-[var(--ink-primary)]">
                {item.role}
              </h3>
              <p className="shrink-0 text-[11px] text-[var(--ink-caption)]">
                {item.period}
              </p>
            </div>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {item.organization}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {item.summary}
            </p>
          </article>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="mt-10 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--rule-inner)] text-[11px] uppercase tracking-wider text-[var(--ink-caption)]">
              <th className="py-3 pr-4 font-medium">Role</th>
              <th className="py-3 pr-4 font-medium">Organization</th>
              <th className="py-3 pr-4 font-medium">Period</th>
              <th className="py-3 font-medium">Focus</th>
            </tr>
          </thead>
          <tbody>
            {experience.map((item) => (
              <tr
                key={`${item.organization}-${item.role}-${item.period}`}
                className="border-b border-[var(--rule-inner)] align-top"
              >
                <td className="py-4 pr-4 text-sm font-medium text-[var(--ink-primary)]">
                  {item.role}
                </td>
                <td className="py-4 pr-4 text-sm text-[var(--ink-secondary)]">
                  {item.organization}
                </td>
                <td className="whitespace-nowrap py-4 pr-4 text-sm text-[var(--ink-muted)]">
                  {item.period}
                </td>
                <td className="py-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionReveal>
  );
}
