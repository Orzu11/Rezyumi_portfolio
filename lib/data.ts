import type {
  NavLink,
  SkillGroup,
  Project,
  Stat,
  Language,
  ContactItem,
} from "@/types";

export const SITE = {
  name: "Orzumurod Suyunboyev",
  title: "Orzumurod Suyunboyev — Frontend Developer",
  description:
    "Junior Frontend Developer from Tashkent crafting modern web apps with React, Next.js & TypeScript.",
  email: "suyunboyevorzumurod@gmail.com",
  phone: "+998 95 001 16 51",
  github: "https://github.com/Orzu11",
  location: "Tashkent, Uzbekistan",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO_ROLES: string[] = [
  "Frontend Developer",
  "React Specialist",
  "UI Architect",
  "Next.js Engineer",
];

export const HERO_STATS: Stat[] = [
  { value: "2+", label: "Projects" },
  { value: "5+", label: "Technologies" },
  { value: "UZ", label: "Tashkent" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    num: "01",
    title: "Core Stack",
    description: "The foundation. Fast, typed, scalable.",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    num: "02",
    title: "Styling",
    description: "Pixel-perfect from design to browser.",
    skills: ["Tailwind CSS", "CSS3", "HTML5", "Figma to Code"],
  },
  {
    num: "03",
    title: "State & API",
    description: "Data flows cleanly, state stays predictable.",
    skills: ["Zustand", "Redux", "REST API"],
  },
  {
    num: "04",
    title: "Tooling",
    description: "Shipping code that can be tracked and improved.",
    skills: ["Git & GitHub", "Figma", "Vue.js"],
  },
];

export const ALL_SKILLS: string[] = [
  "React.js", "Next.js", "TypeScript", "Tailwind CSS",
  "Zustand", "Redux", "REST API", "Vue.js",
  "Git", "Figma", "HTML5", "CSS3", "JavaScript",
];

export const PROJECTS: Project[] = [
  {
    num: "01",
    year: "2024",
    tag: "Web App",
    title: "Product Management System",
    subtitle: "End-to-end inventory & product control",
    description:
      "A production-ready management application with clean architecture, responsive design, and smooth state management. Built to scale.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
    githubUrl: "https://github.com/Orzu11",
  },
  {
    num: "02",
    year: "2024",
    tag: "Platform",
    title: "Exam Task Platform",
    subtitle: "Multilingual assessment platform",
    description:
      "High-performance multilingual platform with modern architecture. Optimised for speed across all devices.",
    technologies: ["React", "i18n", "Responsive UI", "Performance"],
    githubUrl: "https://github.com/Orzu11",
  },
];

export const ABOUT_STATS: Stat[] = [
  { value: "2+", label: "Projects live" },
  { value: "5+", label: "Tech mastered" },
  { value: "2025", label: "Najot course" },
  { value: "∞", label: "Will to learn" },
];

export const LANGUAGES: Language[] = [
  { name: "Uzbek", level: "Native", percentage: 100 },
  { name: "Russian", level: "Native", percentage: 100 },
  { name: "English", level: "Basic", percentage: 40 },
  { name: "Korean", level: "Beginner", percentage: 15 },
];

export const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: "✉",
    label: "Email",
    value: "suyunboyevorzumurod@gmail.com",
    href: "mailto:suyunboyevorzumurod@gmail.com",
  },
  {
    icon: "☎",
    label: "Phone",
    value: "+998 95 001 16 51",
    href: "tel:+998950011651",
  },
  {
    icon: "⌥",
    label: "GitHub",
    value: "github.com/Orzu11",
    href: "https://github.com/Orzu11",
    external: true,
  },
  {
    icon: "◉",
    label: "Location",
    value: "Tashkent, Uzbekistan",
  },
];
