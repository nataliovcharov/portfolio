/**
 * Project registry. To add a project:
 *   1. Add an entry below.
 *   2. Create src/content/projects/<slug>.mdx with the write-up.
 */
export type ProjectLink = { label: string; href: string };

export type Screenshot = {
  src: string;
  // dark mode version, when the app has one
  srcDark?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  featured?: boolean;
  video?: { src: string; poster: string };
  // wide image (16:9) for the featured card, when there's no video
  cover?: string;
  screenshots?: Screenshot[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "imot2",
    title: "IMOT²",
    summary:
      "A multi-tenant platform for real estate agencies, with a dashboard for leads, listings and viewings and an AI chat assistant for their websites. In Macedonian, Albanian and English.",
    year: "2026",
    role: "Co-founder",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Fastify", "Supabase", "PostgreSQL"],
    featured: true,
    cover: "/images/imot2-cover.jpg",
    screenshots: [
      {
        src: "/images/imot2-dashboard.jpg",
        srcDark: "/images/imot2-dashboard-dark.jpg",
        alt: "Dashboard home with listing and viewing totals, today's priorities and the lead pipeline",
        caption: "The agency's home screen",
        width: 1920,
        height: 1200,
      },
      {
        src: "/images/imot2-leads.jpg",
        srcDark: "/images/imot2-leads-dark.jpg",
        alt: "Table of leads with their source, interest, assigned agent and stage",
        caption: "Leads from the website, the AI chat and Viber",
        width: 1920,
        height: 1200,
      },
      {
        src: "/images/imot2-assistant.jpg",
        srcDark: "/images/imot2-assistant-dark.jpg",
        alt: "List of AI assistant conversations, some marked as needing an agent",
        caption: "Conversations that need a person are flagged",
        width: 1920,
        height: 1200,
      },
      {
        src: "/images/imot2-chat.jpg",
        alt: "Chat widget answering a search for a flat with a matching listing and a button to book a viewing",
        caption: "The chat widget on an agency's website",
        width: 800,
        height: 1600,
      },
    ],
    links: [],
  },
  {
    slug: "dupka",
    title: "Dupka",
    summary:
      "A web app for reporting potholes in Skopje. A YOLO model I trained finds the damage, faces and plates get blurred, and reports show up on a public map.",
    year: "2026",
    role: "Solo project",
    tags: ["Python", "FastAPI", "PostGIS", "React", "PyTorch", "YOLO", "Docker"],
    featured: true,
    video: {
      src: "/videos/dupka-demo.mp4",
      poster: "/images/dupka-poster.jpg",
    },
    links: [{ label: "Source code", href: "https://github.com/nataliovcharov/dupka" }],
  },
  {
    slug: "hydroforest",
    title: "HydroForest",
    summary:
      "A water tracking app where every bottle you drink grows a tree in your own digital forest, with daily streaks, a leaderboard and friends.",
    year: "2025",
    role: "Team project",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Mocha"],
    links: [],
  },
  {
    slug: "wearther",
    title: "WEARther",
    summary:
      "A web app that pairs real-time weather with outfit recommendations, built as a Dockerized monorepo with per-service CI/CD.",
    year: "2024",
    role: "Team project",
    tags: ["Python", "MongoDB", "Docker", "GitHub Actions", "DigitalOcean"],
    featured: true,
    links: [
      // Hidden until the repo is public on your own account:
      // { label: "Source code", href: "https://github.com/software-students-fall2024/5-final-java_and_the_scripts_1" },
    ],
  },
  {
    slug: "voice-journal",
    title: "Voice Journal",
    summary:
      "A hands-free journal that transcribes your speech, analyzes its sentiment and charts your mood over time.",
    year: "2024",
    role: "Team project",
    tags: ["Machine Learning", "Flask", "MongoDB", "Docker", "GitHub Actions"],
    featured: true,
    links: [
      // Hidden until the repo is public on your own account:
      // { label: "Source code", href: "https://github.com/software-students-fall2024/4-containers-java-and-the-scripts-1" },
    ],
  },
  {
    slug: "python-package",
    title: "Python Package on PyPI",
    summary:
      "A tested, documented Python package with four configurable functions, published to PyPI with automated CI.",
    year: "2024",
    role: "Team project",
    tags: ["Python", "pytest", "pipenv", "PyPI", "GitHub Actions"],
    links: [
      // Hidden until the repo is public on your own account:
      // { label: "Source code", href: "https://github.com/software-students-fall2024/3-python-package-java_and_the_scripts_" },
      // TODO: add { label: "PyPI package", href: "https://pypi.org/project/<name>/" }
    ],
  },
  {
    slug: "app-specification",
    title: "Mobile App Specification",
    summary:
      "A complete product specification for a mobile app — from vision statement and user stories to UML and a clickable Figma prototype.",
    year: "2024",
    role: "Team project",
    tags: ["Product", "Figma", "UML", "Requirements"],
    links: [
      {
        label: "Figma prototype",
        href: "https://www.figma.com/proto/x2JhHpZTehmD7ZdGMTlu7I/SEprojectwireframe?node-id=0-1&t=jdBQfUi0t9potZVz-1",
      },
      // Hidden until the repo is public on your own account:
      // { label: "Source code", href: "https://github.com/software-students-fall2024/1-specification-java-and-the-scripts" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
