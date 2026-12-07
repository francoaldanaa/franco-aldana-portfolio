"use client";

import { IPhoneVideoShowcase } from "@/components/iphone-video-showcase";
import { ProjectLogo } from "@/components/project-logo";
import { SectionReveal } from "@/components/section-reveal";
import type { Project } from "@/config/projects";

const categoryLabel: Record<Project["category"], string> = {
  personal: "Personal product",
  professional: "Professional work",
  prototype: "Independent prototype",
  consulting: "App consulting",
};

export function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const logoHeight = project.logo.height ?? 60;

  const media = (
    <IPhoneVideoShowcase
      videos={project.videos}
      accent={project.accent}
      compact
    />
  );

  const brandLockup = project.brands?.length ? (
    <div className="flex flex-col gap-1">
      {project.brands.map((brand, brandIndex) => {
        const label =
          brandIndex < (project.brands?.length ?? 0) - 1
            ? `${brand.name} /`
            : brand.name;
        return (
          <div key={brand.name} className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brand.src}
              alt=""
              className="h-10 w-auto shrink-0 object-contain object-left md:h-12"
            />
            <p className="text-lg font-medium tracking-tight text-[var(--ink-primary)] md:text-2xl">
              {label}
            </p>
          </div>
        );
      })}
    </div>
  ) : (
    <div className="flex items-center gap-3">
      <ProjectLogo
        name={project.company}
        mode={project.logo.mode}
        src={project.logo.src}
        lightSrc={project.logo.lightSrc}
        className="h-10 w-auto shrink-0 object-contain object-left md:h-[var(--logo-h)]"
        style={
          {
            "--logo-h": `${logoHeight}px`,
            maxWidth: "100%",
          } as React.CSSProperties
        }
      />
      {!project.logo.includesName && (
        <p className="text-xl font-medium tracking-tight text-[var(--ink-primary)] md:text-3xl">
          {project.company}
        </p>
      )}
    </div>
  );

  const copy = (
    <div className="flex min-w-0 flex-col justify-center">
      {brandLockup}

      <p
        className="mt-4 text-[11px] font-medium uppercase tracking-widest md:mt-5"
        style={{ color: project.accent }}
      >
        {categoryLabel[project.category]}
      </p>

      <h3 className="mt-2 text-2xl font-medium tracking-tight text-[var(--ink-primary)] md:text-3xl">
        {project.name}
      </h3>

      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)] md:mt-4">
        {project.description}
      </p>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">{project.role}</p>

      <ul className="mt-5 flex flex-wrap gap-2 md:mt-6">
        {project.technologies.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-[var(--tag-bg)] px-3 py-1 text-[11px] text-[var(--ink-tag)]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );

  const revealedCopy = (
    <SectionReveal delay={(index % 3) * 0.04} amount={0.25}>
      {copy}
    </SectionReveal>
  );

  const mediaFirst = project.layout === "media-left";
  const grid = mediaFirst
    ? "md:grid-cols-[0.95fr_1.05fr]"
    : "md:grid-cols-[1.05fr_0.95fr]";

  // Mobile always stacks phone then copy. Desktop keeps designed column order.
  const mediaOrder = mediaFirst ? "order-1" : "order-1 md:order-2";
  const copyOrder = mediaFirst ? "order-2" : "order-2 md:order-1";

  return (
    <section
      id={project.id}
      className="project-snap flex h-auto items-start overflow-visible py-10 pb-16 md:h-[100svh] md:items-center md:py-10 md:pb-10"
      aria-labelledby={`${project.id}-title`}
    >
      <article
        className={`grid w-full grid-cols-1 items-center gap-4 overflow-visible md:gap-8 ${grid}`}
      >
        <h3 id={`${project.id}-title`} className="sr-only">
          {project.name}
        </h3>
        <div className={mediaOrder}>{media}</div>
        <div className={copyOrder}>{revealedCopy}</div>
      </article>
    </section>
  );
}
