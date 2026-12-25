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

// Routes appear here only once the page exists
export const navItems: readonly { label: string; href: string }[] = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];
