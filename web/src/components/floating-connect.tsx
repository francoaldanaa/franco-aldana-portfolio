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
      className={`fixed bottom-6 right-6 z-50 inline-flex h-11 items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-5 text-[13px] font-medium text-[var(--bg)] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 hover:opacity-90 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      Let’s connect
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/linkedin.png"
        alt=""
        className="size-5 object-contain"
      />
    </a>
  );
}
