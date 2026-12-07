"use client";

import { IPhoneVideoShowcase } from "@/components/iphone-video-showcase";
import { ProjectLogo } from "@/components/project-logo";
import { SectionReveal } from "@/components/section-reveal";
import type { Project } from "@/config/projects";

const categoryLabel: Record<Project["category"], string> = {
  personal: "Personal project",
  professional: "Professional work",
  prototype: "Product prototype",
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
  const logoStyle =
    project.logo.mode === "current-color"
      ? {
          height: logoHeight,
          width: Math.round(logoHeight * 1.8),
          maxWidth: "100%",
        }
      : {
          height: logoHeight,
          width: "auto",
          maxWidth: "100%",
        };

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
        const height = brand.height ?? 48;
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
              className="shrink-0 object-contain object-left"
              style={{ height, width: "auto" }}
            />
            <p className="text-xl font-medium tracking-tight text-[var(--ink-primary)] md:text-2xl">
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
        className="shrink-0 object-contain object-left"
        style={logoStyle}
      />
      {!project.logo.includesName && (
        <p className="text-2xl font-medium tracking-tight text-[var(--ink-primary)] md:text-3xl">
          {project.company}
        </p>
      )}
    </div>
  );

  const copy = (
    <div className="flex min-w-0 flex-col justify-center">
      {brandLockup}

      <p
        className="mt-5 text-[11px] font-medium uppercase tracking-widest"
        style={{ color: project.accent }}
      >
        {categoryLabel[project.category]}
      </p>

      <h3 className="mt-2 text-3xl font-medium tracking-tight text-[var(--ink-primary)]">
        {project.name}
      </h3>

      <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
        {project.description}
      </p>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">{project.role}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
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

  const grid =
    project.layout === "media-left"
      ? "md:grid-cols-[0.95fr_1.05fr]"
      : "md:grid-cols-[1.05fr_0.95fr]";

  return (
    <section
      id={project.id}
      className="project-snap flex h-[100svh] items-center overflow-visible py-8 md:py-10"
      aria-labelledby={`${project.id}-title`}
    >
      <SectionReveal
        delay={(index % 3) * 0.04}
        className="w-full overflow-visible"
        amount={0.45}
      >
        <article
          className={`grid grid-cols-1 items-center gap-6 overflow-visible md:gap-8 ${grid}`}
        >
          <h3 id={`${project.id}-title`} className="sr-only">
            {project.name}
          </h3>
          {project.layout === "media-left" ? (
            <>
              {media}
              {copy}
            </>
          ) : (
            <>
              {copy}
              {media}
            </>
          )}
        </article>
      </SectionReveal>
    </section>
  );
}
