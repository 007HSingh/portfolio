# FEATURES.md — Product Behavior, Routes & Content Model

> Hosting: Cloudflare Workers (Static Assets), no custom domain at launch. Owner: Harsh Singh (alias "Chessman" for playful touches).
> Phase tags: `[P0]` foundation · `[P1]` core site · `[P2]` blog polish · `[P3]` extras.
> **Last Updated:** 2026-12-19

## 1. Site Map

| Route | Purpose | Phase |
| :-- | :-- | :-- |
| `/` | Home: Knight's Tour hero with terminal prompt, backend-leaning headline, featured projects, latest posts, contact CTA | P1 |
| `/about` | Longer story, skills, what I'm looking for, links | P1 |
| `/projects` | Project grid, filterable by tag (no-JS fallback: all shown) | P1 |
| `/projects/[slug]` | Case-study page: problem, approach, stack, outcome, links | P1 |
| `/blog` | Post list, newest first, tag chips | P1 |
| `/blog/[slug]` | Post page (prose layout, TOC, reading time, prev/next) | P1 |
| `/blog/tags/[tag]` | Posts for a tag | P2 |
| `/rss.xml` | RSS feed for published posts | P2 |
| `/search` | Pagefind-powered search | P3 |
| `/404` | Designed not-found page | P1 |

## 2. Content Model

### Blog (`src/content/blog/*.mdx`)

```ts
// src/content.config.ts (shape, finalized at scaffold time)
title: string
description: string          // used for meta + cards, ≤ 160 chars
pubDate: Date
updatedDate?: Date
tags: string[]               // lowercase kebab-case
cover?: image                // optional, with alt
coverAlt?: string
series?: string
draft: boolean               // default false
```

Slug = filename. **Slugs are permanent** (AGENTS L5). Reading time is computed at build time.

### Projects (`src/content/projects/*.mdx`)

```ts
title: string
summary: string              // one line
stack: string[]
role?: string
repo?: url
demo?: url
featured: boolean            // appears on home
order: number                // manual sort
status: "shipped" | "in-progress" | "archived"
```

No invented metrics or claims. Every project must be real and linkable or clearly described.

## 3. Behavior Requirements

- **[P1] Positioning:** headline leads with backend / distributed systems. Skills are shown in two honest tiers (AGENTS L11):
  - **Working with:** Kotlin, Jetpack Compose, Java, Spring Boot, Docker, Nix.
  - **Exploring (distributed backend):** Redis, Kafka, PostgreSQL, gRPC, Kubernetes, observability (OpenTelemetry, Prometheus, Grafana). The developer can promote any of these to "Working with" after shipping real projects.
- **[P1] Links:** GitHub `https://github.com/007HSingh`, LinkedIn `https://www.linkedin.com/in/harsh-singh-iiitkalyani`, email `singhharsh25032008@gmail.com` (shown in footer and About).
- **[P1] Playful alias:** "Chessman" appears in small touches (terminal prompt `chessman@site:~$`, 404 as a "stalemate" page, footer). Real name "Harsh Singh" is the page title, About heading, and metadata.
- **[P1] Launch projects:** only **HoldMeToIt** and **Suraksha Mitra**. No resume page; no resume PDF.
  - *HoldMeToIt:* team project; the developer contributes to general development (bug fixes, new features). No claim of a specific lead role.
  - *Suraksha Mitra:* personal safety and SOS app with an Android client, a Node backend, and Arduino/GSM hardware for a wearable SOS band. the developer built the **entire Android app**; the page must say so and must not claim the backend or hardware.
    - Verified from the repo (`Frontend(App)`): Kotlin, Jetpack Compose with Material 3, Hilt for DI, Room and DataStore for local storage, Retrofit for the API, Navigation Compose, Google Play services location, Bluetooth service for the band, and **Vosk** for offline keyword voice detection. Structured in `data` / `domain` / `di` / `ui` layers with use cases and repositories.
    - Screens: login, OTP verification, panic, emergency contacts, emergency directory, profile.
    - Not to be listed: WorkManager, CameraX, Biometric, Gemini, TensorFlow Lite, Maps. They are declared in Gradle but not imported in the code. Re-check the repo before adding any of them.
    - Links: repo `https://github.com/Harshraj112/surakshaMitra`. The README also links a web page at `https://surakshamitra112.netlify.app/`; do not link it until Harsh confirms.
- **[P1] Home:** hero text renders and is readable before/without the effect; featured projects (max 3) and latest posts (max 3) pulled from collections.
- **[P1] Navigation:** persistent header, current-route indicator, skip-to-content link, footer with social/email links.
- **[P1] SEO:** per-page `<title>`/description, canonical URLs, Open Graph + Twitter meta, JSON-LD `Person` on home and `BlogPosting` on posts, `sitemap.xml`, `robots.txt`.
- **[P1] Performance/a11y:** see AGENTS L2/L4.
- **[P2] Blog extras:** tags, RSS, table of contents, heading anchors, code copy button, prev/next, "last updated" display, draft preview in dev only.
- **[P2] Social cards:** default OG image first; generated per-post OG images are `[P3]`.
- **[P2] Math & chess in posts:** KaTeX build-time math; `[P3]` FEN chess diagrams.
- **[P3] Extras:** search, `/uses` page, command palette, view transitions, optional privacy-respecting analytics (ADR first), comments (OQ-9, default: none).

## 4. Non-Goals (for now)

Light theme · CMS or admin UI · user accounts · comments backend · newsletter backend · i18n.
