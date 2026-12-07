export type SkillCategoryId =
  | "native-ios"
  | "architecture"
  | "ui-ux"
  | "performance"
  | "quality"
  | "ai";

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "native-ios",
    title: "Native iOS Development",
    items: [
      "Swift",
      "SwiftUI & UIKit",
      "Objective-C",
      "Swift Concurrency",
      "Combine",
      "AVFoundation",
      "Core Data",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Maintainability",
    items: [
      "Modular architecture",
      "Dependency injection",
      "Protocol-oriented design",
      "MVVM",
      "State management",
      "Legacy code modernization",
      "Testable architectures",
    ],
  },
  {
    id: "ui-ux",
    title: "UI/UX & Interaction Engineering",
    items: [
      "Complex feed interfaces",
      "Custom animations & transitions",
      "Design systems",
      "Complex navigation flows",
      "FlexLayout",
      "Accessibility",
      "Responsive & adaptive layouts",
    ],
  },
  {
    id: "performance",
    title: "Performance & Data",
    items: [
      "Memory management",
      "Caching & prefetching",
      "Pagination",
      "REST & GraphQL (Apollo)",
      "Performance profiling",
      "Task cancellation & concurrency",
      "Media playback optimization",
    ],
  },
  {
    id: "quality",
    title: "Quality & Product Delivery",
    items: [
      "Unit & UI testing",
      "CI/CD",
      "Analytics & instrumentation",
      "A/B testing & experimentation",
      "Feature flags & progressive rollouts",
      "Cross-functional collaboration",
      "End-to-end feature ownership",
    ],
  },
  {
    id: "ai",
    title: "AI-assisted Engineering",
    items: [
      "Rapid product prototyping",
      "Agentic development workflows",
      "Context engineering",
      "Reusable agent skills & instructions",
      "AI-assisted architecture & refactoring",
      "Code review & validation",
      "Cursor, Claude Code & GitHub Copilot",
    ],
  },
];
