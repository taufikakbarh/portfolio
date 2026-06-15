export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  /** Tech stack chips */
  tags: string[];
  gradient: string;
  /** Short one-liner used on the home grid */
  description: string;
  /** Longer narrative shown on the detail page */
  overview: string;
  role: string;
  timeline: string;
  services: string[];
  /** Optional live link */
  url?: string;
  /** Cover image (matches the home grid) */
  image: string;
  objectPos?: string;
  /** Additional images shown on the detail page */
  gallery: string[];
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "rumkraf",
    title: "Rumkraf",
    category: "Architecture Studio · Web",
    year: "2026",
    tags: ["Figma", "Next.js", "CMS"],
    gradient: "linear-gradient(145deg, #16140f 0%, #232017 45%, #0c0b07 100%)",
    description:
      "Brand site for an architecture studio — design and build, CMS-driven content.",
    overview:
      "Rumkraf is an architecture studio that needed a brand presence as considered as the spaces they build. I led both design and build — a CMS-driven site where the studio can publish projects, journal entries and services without touching a line of code. The result is a calm, editorial experience that lets the work breathe and scales as their portfolio grows.",
    role: "Design & Frontend",
    timeline: "2026 · 6 weeks",
    services: ["Art Direction", "Design", "Frontend", "Headless CMS"],
    image: "/rumkraf-home.jpg",
    objectPos: "center",
    gallery: ["/rumkraf-project.jpg", "/rumkraf-slice.jpg"],
  },
  {
    id: "02",
    slug: "level-up",
    title: "Level Up",
    category: "Habit App · Mobile",
    year: "2026",
    tags: ["React", "Supabase", "Mobile"],
    gradient: "linear-gradient(145deg, #1c1604 0%, #2a2107 45%, #0c0a02 100%)",
    description: "Mobile-first habit builder — every legend started at Level 1.",
    overview:
      "Level Up turns building habits into a game — because every legend started at Level 1. I designed and built a mobile-first experience around streaks, XP and a progression system that makes simply showing up feel rewarding. Built on React and Supabase for realtime sync, so your progress follows you across every device.",
    role: "Design & Frontend",
    timeline: "2026 · Ongoing",
    services: ["Product Design", "Frontend", "Realtime Backend"],
    image: "/level-up-diagonal.png",
    objectPos: "center",
    gallery: ["/level-up-straight.png"],
  },
  {
    id: "03",
    slug: "alprido",
    title: "Alprido",
    category: "Sales Tracker · PWA",
    year: "2025",
    tags: ["React", "PWA", "UI/UX"],
    gradient: "linear-gradient(145deg, #04121f 0%, #06283d 50%, #02101a 100%)",
    description:
      "Attendance & activity tracker for field sales teams. Installable PWA.",
    overview:
      "Alprido is an installable PWA that helps field sales teams log attendance and activity from anywhere — online or off. I focused on a fast, thumb-friendly interface and an offline-first data layer, so reps never lose a record even on patchy connections. Once it's added to the home screen, it feels every bit like a native app.",
    role: "Frontend & UI/UX",
    timeline: "2025 · 8 weeks",
    services: ["UI/UX", "Frontend", "PWA"],
    image: "/alprido.jpg",
    objectPos: "center",
    gallery: ["/alprido-screens.jpg"],
  },
  {
    id: "04",
    slug: "lot-quest",
    title: "Lot Quest",
    category: "Gamification Platform",
    year: "2026",
    tags: ["Next.js", "Supabase", "Cloudflare R2"],
    gradient: "linear-gradient(145deg, #190733 0%, #2e0a5e 45%, #100322 100%)",
    description:
      "Turns property agents' performance into quests & XP — gamified from the ground up.",
    overview:
      "Lot Quest turns property agents' performance into quests and XP — gamified from the ground up. I built the platform end-to-end: a Next.js frontend, a Supabase data layer and Cloudflare R2 for media, all wrapped in a playful, game-inspired interface that makes hitting targets genuinely fun.",
    role: "Full-stack Frontend",
    timeline: "2026 · Ongoing",
    services: ["Product Design", "Frontend", "Backend"],
    image: "/lot-quest.jpg",
    objectPos: "center",
    gallery: ["/lot-quest-screen.jpg"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The next project in the list, wrapping around — used for the detail-page CTA. */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
