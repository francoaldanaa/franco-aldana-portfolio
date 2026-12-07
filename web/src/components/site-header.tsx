import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/config/site";

const nav = [
  { href: "#work", label: "About me" },
  { href: "#reddit-trends", label: "Work" },
  { href: "#about", label: "Career" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule-nav)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[950px] items-center justify-between gap-3 px-4 md:h-[74px] md:px-6">
        <div className="flex min-w-0 items-center gap-4 md:gap-10">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 text-[var(--ink-primary)] transition-opacity hover:opacity-80"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/franco_aldana.jpeg"
              alt=""
              width={32}
              height={32}
              className="size-7 rounded-full object-cover md:size-8"
            />
            <span className="hidden text-[13px] font-medium tracking-tight sm:inline">
              {site.name}
            </span>
          </a>
          <nav
            className="flex min-w-0 items-center gap-3 overflow-x-auto text-[12px] md:gap-9 md:text-[13px]"
            aria-label="Main"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
