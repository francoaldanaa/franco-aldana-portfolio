export type ProjectVideo = {
  id: string;
  /** Flow or recording label (from filename). */
  label: string;
  /** Path under /public when optimized, or original asset filename. */
  src: string;
  poster?: string;
  /** Original filename for copy/optimize scripts. */
  sourceFile: string;
};

export type ProjectLogoConfig = {
  mode: "static" | "theme-tint" | "theme-pair" | "current-color";
  src: string;
  /** Light-theme asset when mode is theme-pair. */
  lightSrc?: string;
  /** Logo already includes brand wordmark — hide company label beside it. */
  includesName?: boolean;
  /** Logo display height in px (default 60). */
  height?: number;
};

export type ProjectBrand = {
  name: string;
  src: string;
  height?: number;
};

export type Project = {
  id: string;
  name: string;
  company: string;
  logo: ProjectLogoConfig;
  /** Optional multi-brand lockup (e.g. Mercado Libre + Mercado Pago). */
  brands?: ProjectBrand[];
  accent: string;
  category: "personal" | "professional" | "prototype" | "consulting";
  description: string;
  role: string;
  technologies: string[];
  layout: "media-left" | "media-right";
  videos: ProjectVideo[];
  /** Optional hero-strip poster override. */
  heroPoster?: string;
};

const v = (
  id: string,
  label: string,
  file: string,
  subfolder?: string,
): ProjectVideo => {
  const base = file.replace(/\.[^.]+$/, "").toLowerCase().replace(/\./g, "-");
  return {
    id,
    label,
    src: `/videos/${base}.mp4`,
    poster: `/videos/posters/${base}.jpg`,
    sourceFile: subfolder ? `${subfolder}/${file}` : file,
  };
};

export const projects: Project[] = [
  {
    id: "reddit-trends",
    name: "Trends",
    company: "Reddit",
    logo: { mode: "static", src: "/logos/reddit.png" },
    accent: "#FF4500",
    category: "professional",
    description:
      "Reddit Pro / Publisher tooling for heavy contributors — publishers and brands that post at scale (for example The New York Times). Trends surfaces recommendations and contribution guidance so those accounts can discover what’s working and keep publishing with momentum.",
    role: "Built the experience from scratch with another developer on the team — including onboarding (not shown in this recording), GraphQL integration, pagination, UI states, optimistic mutations, localization, telemetry, experimentation, and production hardening.",
    technologies: [
      "SwiftUI",
      "UIKit",
      "async/await",
      "Combine",
      "AVFoundation",
      "Core Data",
      "GraphQL / Apollo",
      "Experimentation",
      "Analytics",
    ],
    layout: "media-left",
    videos: [v("reddit-trends", "Trends", "reddit_trends.mov")],
  },
  {
    id: "mercadopago",
    name: "Security Screenlock",
    company: "Mercado Pago / Mercado Libre",
    logo: {
      mode: "static",
      src: "/logos/mercadopago.png",
      includesName: true,
      height: 48,
    },
    brands: [
      { name: "Mercado Libre", src: "/logos/mercadolibre.png", height: 48 },
      { name: "Mercado Pago", src: "/logos/mercadopago.png", height: 48 },
    ],
    accent: "#009EE3",
    category: "professional",
    description:
      "Account-security experience for Mercado Pago — the opening security blocker that protects authentication and device-trust flows before sensitive actions continue.",
    role: "Senior iOS engineer on Account Security for Mercado Libre and Mercado Pago. Owned and evolved native security flows including screen lock, device-security settings, and in-app security methods.",
    technologies: [
      "SwiftUI",
      "UIKit",
      "async/await",
      "Combine",
      "Telemetry",
      "Screenlock",
      "Regulations",
    ],
    layout: "media-right",
    videos: [v("mercadopago", "Security blocker", "mercadopago.mov")],
    heroPoster: "/videos/posters/mercadopago.jpg",
  },
  {
    id: "wetalli",
    name: "End-to-end app development",
    company: "Wetalli",
    logo: { mode: "static", src: "/logos/wetalli.png", height: 48 },
    accent: "#1B5E3B",
    category: "personal",
    description:
      "A household-first iOS app for quickly recording recurring events and understanding what happens over time. It helps couples, families, roommates, pet owners, and caregivers answer simple everyday questions such as “Has the dog been fed?”, “Who watered the plants?”, or “How many times did this happen this week?” Unlike a conventional habit tracker, Wetalli is designed for events that can happen repeatedly and at irregular times. A one-tap interaction—from the app or an interactive widget—creates an entry, while history, charts, reminders, targets, and limits turn those entries into useful shared awareness.",
    role: "Personal product — design, architecture, and native iOS implementation including onboarding and interactive widgets.",
    technologies: ["SwiftUI", "UIKit", "async/await", "Core Data", "WidgetKit"],
    layout: "media-left",
    videos: [
      v("wetalli-onboarding", "Onboarding", "wetalli_onboarding.mov"),
      v("wetalli-widgets", "Widgets", "wetalli_widgets.MP4"),
    ],
  },
  {
    id: "condor",
    name: "Home and New exchange flows",
    company: "Condor",
    logo: {
      mode: "theme-tint",
      src: "/logos/condor.png",
      includesName: true,
      height: 48,
    },
    accent: "#2563EB",
    category: "consulting",
    description:
      "A currency exchange application. Built the flow for completing a new crypto exchange — from quote through confirmation across light and dark treatments.",
    role: "App consulting — shipped the Home experience and the new crypto exchange flow, including default and expired quote states.",
    technologies: ["SwiftUI", "UIKit", "async/await"],
    layout: "media-right",
    videos: [
      v("condor-dark", "Dark", "condor_dark.mov"),
      v("condor-light-default", "Light", "condor_light_default.MP4"),
      v("condor-light-expired", "Expired exchange", "condor_light_expired.mov"),
    ],
  },
  {
    id: "profound",
    name: "Home design and Aim suggestion detail",
    company: "Profound",
    logo: {
      mode: "theme-pair",
      src: "/logos/profound-wordmark-light.png",
      lightSrc: "/logos/profound-wordmark-dark.png",
      includesName: true,
    },
    accent: "#A3A3A3",
    category: "prototype",
    description:
      "A prototype mock for the Profound mobile app, featuring Aim — Profound’s AI Marketing agent — across dark and light presentations.",
    role: "Designed and prototyped the mobile experience for Aim and core Profound surfaces.",
    technologies: ["SwiftUI"],
    layout: "media-left",
    videos: [
      v("profound-dark", "Dark", "profound_dark.mov"),
      v("profound-light", "Light", "profound_light.MP4"),
    ],
  },
];

export const experience = [
  {
    role: "Senior iOS Engineer",
    organization: "Reddit",
    period: "Jun 2022 – Nov 2026",
    summary:
      "Native iOS surfaces serving 20M+ DAU — media, Post Detail, content discovery, publisher tooling, comment prefetching, and Reddit Pro workflows.",
  },
  {
    role: "Senior iOS Engineer",
    organization: "Mercado Libre / Mercado Pago",
    period: "Jan 2020 – Jun 2022",
    summary:
      "Account Security — authentication, device trust, screen lock, and account-protection experiences across Mercado Libre and Mercado Pago.",
  },
  {
    role: "Software Engineer",
    organization: "Policía Federal Argentina — Policía Científica",
    period: "Nov 2015 – Apr 2019",
    summary:
      "Architectures and integration interfaces for AFIS; built SACI (Java/Spring backend + native iOS) for mission-critical identification workflows.",
  },
  {
    role: "Server Administrator & DBA",
    organization: "Policía Federal Argentina — Policía Científica",
    period: "Jun 2014 – Nov 2015",
    summary:
      "Operated AFIS server infrastructure and databases supporting fingerprint-identification workflows.",
  },
  {
    role: "Teaching Assistant",
    organization: "UADE",
    period: "Mar 2019 – Aug 2019",
    summary:
      "Programming III — Algorithms: algorithm and software-design best practices focused on algorithmic efficiency.",
  },
  {
    role: "Computer Science degree",
    organization: "UADE",
    period: "2020",
    summary:
      "Ingeniero en Informática. Final project: AI-assisted sign-language communication system pairing wearable gloves with a mobile app.",
  },
] as const;
