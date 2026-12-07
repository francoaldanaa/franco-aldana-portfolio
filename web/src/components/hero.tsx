"use client";

import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/config/projects";
import { site } from "@/config/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="page-snap mx-auto flex min-h-0 max-w-[950px] flex-col justify-center px-6 pb-12 pt-24 text-center md:min-h-[100svh] md:pb-16 md:pt-28"
    >
      <p className="text-[13px] tracking-wide text-[var(--ink-muted)]">
        {site.name}
      </p>
      <h1 className="mx-auto mt-3 max-w-[700px] text-[2rem] font-medium tracking-tight text-[var(--ink-primary)] md:mt-4 md:text-[56px] md:leading-[64px]">
        {reduce ? (
          site.title
        ) : (
          <Line delay={0}>{site.title}</Line>
        )}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base font-medium tracking-tight text-[var(--ink-primary)] md:mt-5 md:text-xl md:leading-snug">
        {reduce ? (
          site.tagline
        ) : (
          <Line delay={0.1}>{site.tagline}</Line>
        )}
      </p>
      <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-[var(--ink-secondary)] md:mt-5 md:text-[15px]">
        {site.description}
      </p>

      <dl className="mx-auto mt-6 grid w-full max-w-2xl grid-cols-3 gap-2 md:mt-8 md:gap-4">
        {site.metrics.map((metric) => (
          <div
            key={metric.value}
            className="rounded-xl border border-[var(--rule-inner)] bg-[var(--well-bg)] px-2 py-2.5 text-center md:px-4 md:py-3"
          >
            <dt className="text-sm font-medium tracking-tight text-[var(--ink-primary)] md:text-lg">
              {metric.value}
            </dt>
            <dd className="mt-1 text-[10px] leading-snug text-[var(--ink-muted)] md:text-[12px]">
              {metric.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10">
        <a href="#reddit-trends" className="btn-primary">
          Explore my work
        </a>
        <a href="#contact" className="btn-secondary">
          Contact
        </a>
      </div>

      <motion.div
        className="mt-10 hidden grid-cols-2 gap-3 sm:grid sm:grid-cols-3 md:mt-16 md:grid-cols-5 md:gap-4"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="App preview strip"
      >
        {projects.map((project) => {
          const poster =
            project.heroPoster ?? project.videos[0]?.poster ?? "";
          return (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="group overflow-hidden rounded-2xl border border-[var(--rule-inner)] bg-[var(--well-bg)] outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--ink-primary)]"
              aria-label={`Jump to ${project.name}`}
            >
              <motion.div
                className="aspect-[9/16] w-full bg-[#111]"
                whileHover={reduce ? undefined : { y: -4 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poster}
                  alt=""
                  className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </motion.div>
            </a>
          );
        })}
      </motion.div>
    </section>
  );
}

function Line({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
