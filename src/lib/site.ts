// Single source of truth for identity, links and skills (AGENTS.md L1, L11)

export const site = {
  name: "Harsh Singh",
  alias: "Chessman",
  tagline: "Full stack Android developer",
  description:
    "Portfolio and blog of Harsh Singh, a full stack Android developer working with Kotlin, Jetpack Compose and Spring Boot.",
  email: "singhharsh25032008@gmail.com",
  links: {
    github: "https://github.com/007HSingh",
    linkedin: "https://www.linkedin.com/in/harsh-singh-iiitkalyani",
  },
  // Must match the --color-paper token; meta tags cannot read CSS variables
  themeColor: "#f1f7f8",
  themeColorDark: "#0f0f12",
} as const;

// One list; each entry is attested by the developer (ADR-026)
export const skills = [
  "Kotlin",
  "Jetpack Compose",
  "Java",
  "Spring Boot",
  "Docker",
  "Nix",
  "Redis",
  "Kafka",
  "PostgreSQL",
  "gRPC",
  "Kubernetes",
  "OpenTelemetry",
  "Prometheus",
  "Grafana",
] as const;

// Mirrors the GitHub profile README (github.com/007HSingh/007HSingh)
export const toolkit = [
  {
    name: "Languages",
    items: [
      "Java",
      "Kotlin",
      "TypeScript",
      "JavaScript",
      "Python",
      "Rust (learning)",
      "Lua",
    ],
  },
  {
    name: "Frontend and mobile",
    items: [
      "HTML5",
      "CSS3",
      "Next.js",
      "Tailwind CSS",
      "Jetpack Compose",
      "React",
    ],
  },
  { name: "Backend", items: ["Spring Boot", "Node.js", "Express.js"] },
  { name: "Database", items: ["PostgreSQL", "Prisma", "Firebase", "SQLite"] },
  {
    name: "DevOps and systems",
    items: [
      "Docker",
      "GitHub Actions",
      "NixOS",
      "Linux",
      "Bash",
      "Podman",
      "Vercel",
      "Cloudflare Workers",
    ],
  },
  {
    name: "Tools",
    items: [
      "Git",
      "Android Studio",
      "OpenCV",
      "Neovim",
      "IntelliJ IDEA",
      "Gradle",
      "Maven",
      "Postman",
      "Figma",
    ],
  },
] as const;

// Attested skills that the profile README does not list
const extras: Record<string, readonly string[]> = {
  Backend: ["Kafka", "gRPC"],
  Database: ["Redis"],
  "DevOps and systems": [
    "Nix",
    "Kubernetes",
    "OpenTelemetry",
    "Prometheus",
    "Grafana",
  ],
};

export const stackGroups = toolkit.map(({ name, items }) => ({
  name,
  items: [...items, ...(extras[name] ?? [])],
}));

// Routes appear here only once the page exists
export const navItems: readonly { label: string; href: string }[] = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
