export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "UI & Product",
    items: [
      "UIKit",
      "SwiftUI",
      "Complex UX",
      "Navigation",
      "UI state management",
      "Product experimentation",
    ],
  },
  {
    title: "Concurrency & Performance",
    items: [
      "async/await",
      "Cancellation",
      "Caching",
      "Prefetching",
      "Pagination",
      "Performance & memory optimization",
    ],
  },
  {
    title: "Platform & Quality",
    items: [
      "GraphQL / Apollo",
      "Combine",
      "Core Data",
      "FlexLayout",
      "AVFoundation",
      "Complex feed interfaces",
      "Snapshot testing",
      "Analytics / instrumentation",
    ],
  },
  {
    title: "Accessibility",
    items: [
      "Accessibility as a first-class requirement",
      "VoiceOver-friendly flows",
      "Accessible interaction design",
    ],
  },
  {
    title: "AI-assisted engineering",
    items: [
      "Solution exploration",
      "Implementation planning",
      "Code generation / review",
      "Debugging",
      "Cursor",
      "ChatGPT",
      "GitHub Copilot",
    ],
  },
];
