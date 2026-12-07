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
      "Reddit Pro tooling for publishers, brands, and professional content creators posting at scale. Trends surfaces recommendations and contribution guidance so those accounts can discover what’s working and keep publishing with momentum.",
    role: "Co-developed the experience from the ground up, contributing across architecture, native UI implementation, GraphQL integration, and production delivery — including pagination, UI states, optimistic mutations, localization, telemetry, and experimentation.",
    technologies: [
      "SwiftUI",
      "UIKit",
      "Swift Concurrency",
      "Combine",
      "GraphQL / Apollo",
      "Experimentation",
      "Analytics",
    ],
    layout: "media-left",
    videos: [v("reddit-trends", "Trends", "reddit_trends.mov")],
  },
  {
    id: "mercadopago",
    name: "Security Screen Lock",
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
      "A native security experience designed to protect users’ financial accounts through device-level authentication and access protection.",
    role: "Senior iOS engineer on Account Security for Mercado Libre and Mercado Pago. Built and evolved screen-lock and related authentication flows where reliability, edge cases, and careful state handling matter inside a large-scale fintech application.",
    technologies: [
      "SwiftUI",
      "UIKit",
      "Swift Concurrency",
      "Combine",
      "Telemetry",
    ],
    layout: "media-right",
    videos: [v("mercadopago", "Screen lock", "mercadopago.mov")],
    heroPoster: "/videos/posters/mercadopago.jpg",
  },
  {
    id: "wetalli",
    name: "Shared Household Tracking",
    company: "Wetalli",
    logo: { mode: "static", src: "/logos/wetalli.png", height: 48 },
    accent: "#2F9B63",
    category: "personal",
    description:
      "A household-first iOS app for recording recurring everyday events and turning them into shared awareness — from one-tap logging and interactive widgets to history, charts, reminders, and limits.",
    role: "Independent product ownership end to end: product definition, UI/UX design, architecture, and native iOS implementation.",
    technologies: ["SwiftUI", "UIKit", "Swift Concurrency", "Core Data", "WidgetKit"],
    layout: "media-left",
    videos: [
      v("wetalli-onboarding", "Onboarding", "wetalli_onboarding.mov"),
      v("wetalli-widgets", "Widgets", "wetalli_widgets.MP4"),
    ],
  },
  {
    id: "condor",
    name: "Crypto Exchange Experience",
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
      "A currency exchange application focused on multi-step crypto transaction flows — custom animations and transitions, transaction lifecycle and UI state management, and time-sensitive quotes with expiration states.",
    role: "App consulting engagement covering the Home experience and a new crypto exchange flow, with careful attention to UX in financial transactions across light and dark treatments.",
    technologies: ["SwiftUI", "UIKit", "Swift Concurrency"],
    layout: "media-right",
    videos: [
      v("condor-dark", "Dark", "condor_dark.mov"),
      v("condor-light-default", "Light", "condor_light_default.MP4"),
      v("condor-light-expired", "Expired quote", "condor_light_expired.mov"),
    ],
  },
  {
    id: "profound",
    name: "AI Marketing — Mobile Product Concept",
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
      "An independent native iOS prototype exploring how Profound’s AI marketing capabilities could translate into an intuitive mobile experience. Focused on actionable insights, AI-generated recommendations, and progressive exploration of suggested actions.",
    role: "Independent product exploration — not official Profound work. Emphasizes product thinking, mobile-first adaptation, and native interaction patterns for a complex desktop-oriented product.",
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
    role: "Computer Engineering",
    organization: "UADE",
    period: "2020",
    summary:
      "Ingeniero en Informática (Computer Engineering). Final project: AI-assisted sign-language communication system pairing wearable gloves with a mobile app.",
  },
] as const;
