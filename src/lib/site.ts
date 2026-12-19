// Single source of truth for identity, links and skills (AGENTS.md L1, L11)

export const site = {
  name: "Harsh Singh",
  alias: "Chessman",
  tagline: "Backend developer in training",
  description:
    "Portfolio and blog of Harsh Singh: Kotlin, Spring Boot and a growing focus on distributed backend systems.",
  email: "singhharsh25032008@gmail.com",
  links: {
    github: "https://github.com/007HSingh",
    linkedin: "https://www.linkedin.com/in/harsh-singh-iiitkalyani",
  },
  // Must match the --ink-950 token; meta tags cannot read CSS variables
  themeColor: "#0e0f14",
} as const;

// Two honest tiers: only things used in real projects go under workingWith
export const skills = {
  workingWith: [
    "Kotlin",
    "Jetpack Compose",
    "Java",
    "Spring Boot",
    "Docker",
    "Nix",
  ],
  exploring: [
    "Redis",
    "Kafka",
    "PostgreSQL",
    "gRPC",
    "Kubernetes",
    "OpenTelemetry",
    "Prometheus",
    "Grafana",
  ],
} as const;

// Routes appear here only once the page exists
export const navItems: readonly { label: string; href: string }[] = [];
