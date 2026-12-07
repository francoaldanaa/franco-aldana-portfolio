import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/config/site";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule-nav)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[950px] items-center justify-between px-6">
        <div className="flex items-center gap-8 md:gap-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[var(--ink-primary)] transition-opacity hover:opacity-80"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/franco_aldana.jpeg"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full object-cover"
            />
            <span className="text-[13px] font-medium tracking-tight">
              {site.name}
            </span>
          </a>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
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
