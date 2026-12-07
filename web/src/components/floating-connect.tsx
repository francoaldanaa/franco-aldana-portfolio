"use client";

import { useEffect, useState } from "react";
import { links } from "@/config/site";

export function FloatingConnect() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const top = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!top || !contact) return;

    const state = { top: true, contact: false };

    const update = () => {
      setVisible(!state.top && !state.contact);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === "top") {
            state.top = entry.isIntersecting;
          }
          if (entry.target.id === "contact") {
            state.contact = entry.isIntersecting;
          }
        }
        update();
      },
      { threshold: 0.2 },
    );

    observer.observe(top);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={links.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 inline-flex h-11 items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-3.5 text-[13px] font-medium text-[var(--bg)] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 hover:opacity-90 md:right-6 md:bottom-6 md:px-5 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <span className="hidden sm:inline">Let’s connect</span>
      <span className="sm:hidden">Connect</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/linkedin.png"
        alt=""
        className="size-5 object-contain"
      />
    </a>
  );
}
