import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { FloatingConnect } from "@/components/floating-connect";
import { Hero } from "@/components/hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { SectionReveal } from "@/components/section-reveal";
import { SectionWheel } from "@/components/section-wheel";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/config/projects";
import { site } from "@/config/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <SectionWheel />
      <FloatingConnect />
      <main className="pb-8 md:pb-0">
        <Hero />

        <section
          id="work"
          className="page-snap flex items-center py-10 md:min-h-[100svh] md:py-0"
        >
          <div className="mx-auto w-full max-w-[950px] px-6 py-8 md:py-20">
            <SectionReveal>
              <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-caption)]">
                About me
              </p>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-[var(--ink-secondary)] md:text-lg">
                I like working close to the product — pairing with Design and
                Product, sweating interaction details, and staying with features
                long enough to make them reliable in production. Most of my
                recent work has been native iOS at consumer scale; the through
                line is craftsmanship and clear ownership.
              </p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {site.aboutExtras.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-[13px] font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>

        <div className="mx-auto max-w-[950px] px-6">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div
          className="page-snap flex items-center py-10 md:min-h-[100svh] md:py-0"
          id="about"
        >
          <div className="mx-auto w-full max-w-[950px] px-6">
            <ExperienceSection />
          </div>
        </div>

        <section
          id="expertise"
          className="page-snap flex items-center py-10 md:min-h-[100svh] md:py-0"
        >
          <div className="mx-auto w-full max-w-[950px] px-6">
            <ExpertiseSection />
          </div>
        </section>

        <footer
          className="page-snap flex items-center py-10 pb-24 md:min-h-[100svh] md:py-0"
          id="contact"
        >
          <div className="mx-auto w-full max-w-[950px] px-6">
            <ContactSection />
          </div>
        </footer>
      </main>
    </>
  );
}
