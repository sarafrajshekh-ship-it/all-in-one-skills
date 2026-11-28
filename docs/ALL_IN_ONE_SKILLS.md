# 🏛️ ALL-IN-ONE SKILLS — THE UNIVERSAL BUILD SYSTEM
### From Natural-Language Idea (NLM) → Fully Functional, Eye-Pleasing, Secure App / SaaS / Web
### The AI IDE Auto-Decides: Stack · Architecture · UI · Code · Prompts · Bugs · Security · Deploy

**Version:** 1.0.0 (2026 Edition)
**Merges:** `EXPO_SKILL.md` · `FLUTTER_VIBE_MASTER.md` · `SKILL.md` (Expo Agent Bible) · `MASTER_PROMPT_GUIDE.md`

---

> ## 🚀 HOW TO ACTIVATE
>
> Place this file at project root (or paste into any AI IDE / agent chat) and send:
>
> ```
> Read ALL_IN_ONE_SKILLS.md. Activate the Universal Build System.
>
> IDEA:    [Describe your app/SaaS in plain English — 2 to 10 sentences]
> TARGET:  [auto / web / saas / mobile / desktop / all]
> VIBE:    [auto / describe the look: dark cyberpunk, clean minimal, bold colorful…]
> BUDGET:  [free-tier / lean / funded]   ← affects hosting + 3rd-party choices
> MODE:    [full-auto / approve-each-phase]
>
> Start at Stage 0. Show the full stage plan first. Output every file completely.
> ```
>
> In **full-auto**, the agent runs all 10 stages without stopping.
> In **approve-each-phase**, it stops for your ✅ after every stage.
> **Golden law:** *No placeholders. No pseudo-code. No TODOs. Every file complete.*

---

## 📖 TABLE OF CONTENTS

1. [The Vision](#vision)
2. [The Universal Pipeline — 10 Stages](#pipeline)
3. [The Auto-Decision Engine (Stack Picker)](#autodecide)
4. [The Repo Registry — Best GitHub Repos per Stage](#repos)
5. [Playbook A — Web App / SaaS (TypeScript)](#web)
6. [Playbook B — Mobile App (Expo / React Native)](#mobile)
7. [Playbook C — Mobile App (Flutter)](#flutter)
8. [UI Auto-Design System (Eye-Pleasing by Default)](#ui)
9. [The Prompt Control System (How to Drive the Agent)](#prompts)
10. [Security Gate (Mandatory Before Ship)](#security)
11. [Test · Fix · Polish Loop](#testfix)
12. [Deploy & Handover](#deploy)
13. [Master Build Checklist (All Stages)](#checklist)

---

<a name="vision"></a>
## 1. THE VISION

You speak a natural-language idea. The AI IDE produces a **production-ready, secure, beautiful product** — not a prototype.

This file is the **brain** (the HOW). Your prompt is the **voice** (the WHAT).

| The agent MUST auto-decide | Using |
|---|---|
| Platform & stack | Stage 2 Auto-Decision Engine below |
| Architecture | Stage playbooks (feature-first, clean layers) |
| UI / UX | Stage "UI Auto-Design System" (design tokens, motion, a11y) |
| Task order | Repo-backed task systems (spec-kit, BMAD, Task Master) |
| Bug fixing | Test-Fix Loop + SWE-agent-style repos |
| Security | Security Gate — hard blocker, cannot ship without passing |
| Delivery | Build report + handover checklist |

**Immutable laws (every stage):**
1. TypeScript strict everywhere (web/mobile TS stacks); Dart sound-null-safety (Flutter).
2. Zero `any`. Zero placeholder code. Zero lorem ipsum — realistic seed data only.
3. Every screen handles **loading → skeleton, error → retry, empty → illustrated state**.
4. Security Gate must pass before Stage 10.
5. Secrets never in client bundles; tokens only in OS secure storage.
6. Output `BUILD_REPORT.md` at the end — the product is "done" only when the report says so.

---

<a name="pipeline"></a>
## 2. THE UNIVERSAL PIPELINE — 10 STAGES

```
STAGE 0  IDEA INTELLIGENCE   Parse the NL brief → Product Vision doc
STAGE 1  SPEC                PRD + user stories + data models (spec-kit/BMAD style)
STAGE 2  DECISION            Auto-select stack + architecture (Section 3)
STAGE 3  PLAN                Task graph: ordered, dependency-aware, file-level
STAGE 4  SCAFFOLD            Repo scaffold + tooling + CI skeleton
STAGE 5  DATA & BACKEND      Schema, auth, APIs, storage, realtime
STAGE 6  UI FOUNDATION       ui-ux-pro-max design intelligence → Stitch → design tokens
STAGE 7  FEATURES            Build features one by one, parallel-safe
STAGE 8  HARDEN              Security Gate (checklist+Semgrep+Shannon pentest) + perf + a11y
STAGE 9  TEST & FIX          E2E + unit + bug loop (escalate: REA → Shannon) until green
STAGE 10 SHIP & HANDOVER     Deploy + monitoring + BUILD_REPORT.md
```

### Stage 0 — Idea Intelligence
Agent extracts from the brief: users, core jobs-to-be-done, MUST-HAVE vs NICE-TO-HAVE features, data entities, integrations (payments? maps? chat? AI?), and riskiest assumption. Output: `docs/00-vision.md`.

### Stage 1 — Spec
Produce `docs/01-prd.md` with: personas, user stories (Given/When/Then), feature list with acceptance criteria, **data models with fields and relations**, non-goals. Use spec-driven repos (Section 4) as methodology — the agent runs the spec workflow in-repo (constitution → spec → plan → tasks → implement), never skipping review gates.

### Stage 2 — Decision
Run the Auto-Decision Engine (Section 3). Announce the chosen stack with a 3-line rationale. User can override with `TECH STACK: …` in the brief.

### Stage 3 — Plan
Break the spec into ordered tasks with dependencies (use the Task-Master pattern: PRD → task list → complexity check → expansion of complex tasks → one task at a time). Each task names: files to create, agent role, acceptance criteria. Maintain `CONTRACTS.md` for shared types/routes so parallel work never collides.

### Stages 4–7 — Build
Follow the chosen playbook (Sections 5–7). Phase order is always: scaffold → data → state → navigation → UI system → features → platform → security → tests → devops.

### Stage 8 — Harden
Run the Security Gate (Section 10) and the hardening checklist. No shipping with failures.

### Stage 9 — Test & Fix
E2E the critical user journeys; run static analysis; iterate the bug loop until green.

### Stage 10 — Ship & Handover
Deploy (Section 12), wire monitoring, generate `BUILD_REPORT.md`, hand the user a working product + credentials doc + "how to run" + "how to extend".

---

<a name="autodecide"></a>
## 3. THE AUTO-DECISION ENGINE (STACK PICKER)

The agent asks (internally): *Who uses it, on what device, do they pay, does it need push/native hardware?*

```
┌─────────────────────────────────────────────────────────────┐
│ Q1. Where do users live?                                    │
│   Browser only, content/SaaS, no native hardware            │
│     → WEB/SaaS PLAYBOOK (Section 5)                         │
│   App stores needed, camera/GPS/push/biometric, or both     │
│     stores AND web → MOBILE PLAYBOOK (6 or 7)               │
│                                                             │
│ Q2. If mobile — which framework?                            │
│   Web skills (React/TS) on team, one codebase + web output, │
│   fastest iteration, OTA updates needed                     │
│     → EXPO / REACT NATIVE (Section 6)   ← default           │
│   Team knows Dart, wants 6-platform reach (incl. desktop),  │
│   pixel-perfect custom UI, strong offline                   │
│     → FLUTTER (Section 7)                                   │
│                                                             │
│ Q3. Backend — how much control?                             │
│   Fastest to production, auth+DB+storage+realtime+RLS       │
│     → SUPABASE                          ← default           │
│   Deep ecosystem, functions, analytics                      │
│     → FIREBASE                                              │
│   Full control / server-first typesafe API                  │
│     → tRPC or Next.js API + Drizzle on Postgres             │
│   Single-binary simplicity, self-host                       │
│     → POCKETBASE                                            │
│                                                             │
│ Q4. Payments?  SaaS/subscriptions → Stripe (web) or         │
│     RevenueCat (mobile IAP). One-time → Stripe Checkout.    │
│ Q5. AI features?  Vercel AI SDK (web) / server-side proxy   │
│     (mobile). Keys never on client.                         │
└─────────────────────────────────────────────────────────────┘
```

### Default stack (when the brief says "auto")

| Concern | Web / SaaS | Mobile (RN) | Mobile (Flutter) |
|---|---|---|---|
| Framework | Next.js (App Router) | Expo SDK (latest) | Flutter stable |
| Language | TypeScript strict | TypeScript strict | Dart 3 |
| UI | Tailwind + shadcn/ui | NativeWind (Tailwind) | Material 3 + design tokens |
| State | Zustand (client) + TanStack Query (server) | Zustand + TanStack Query | Riverpod (code-gen) |
| Validation | Zod (single source of truth) | Zod | Freezed + custom validators |
| Backend | Supabase (+ Drizzle if custom SQL) | Supabase | Supabase or Firebase |
| Auth | Auth.js / Supabase Auth | Supabase Auth + SecureStore | Supabase/Firebase Auth + secure storage |
| Forms | react-hook-form + zodResolver | react-hook-form + zodResolver | flutter_form_builder |
| Lists/Tables | TanStack Table | FlashList | ListView.builder / Slivers |
| Animations | Motion (framer-motion) | Reanimated 3 | Implicit animations / Lottie |
| Icons | Lucide | @expo/vector-icons (Lucide set) | material icons / Lucide Flutter |
| Testing | Vitest + Playwright | Jest + RNTL + Maestro | flutter_test + integration_test |
| E2E / QA | Playwright | Maestro (physical flows) | integration_test |
| Errors | Sentry | Sentry (sentry-expo) | Sentry (sentry_flutter) |
| Deploy | Vercel / Coolify (self-host) | EAS Build + EAS Submit | Fastlane / stores |

---

<a name="repos"></a>
## 4. THE REPO REGISTRY — BEST GITHUB REPOS PER STAGE

> The agent should consult these repos for patterns, and — where the repo is a tool —
> actually install/use it. Star counts as of Nov 2026 (verified via GitHub API).

### 🧠 Stage 0–1: Idea → Spec → Tasks (the "brain" layer)

| Repo | ⭐ | Use it for |
|---|---|---|
| **github/spec-kit** | 150k | Spec-Driven Development toolkit: `/constitution` `/specify` `/plan` `/tasks` `/implement` — the canonical SDD pipeline. Use as the methodology for Stages 1–3. |
| **bmad-code-org/BMAD-METHOD** | 55k | "Breakthrough Method for Agile AI-Driven Development" — multi-agent roles (Analyst → PM → Architect → SM → Dev → QA) with artifacts between them. Great when you want role-based agent teams. |
| **eyaltoledano/claude-task-master** | 28k | AI task management: PRD → dependency-aware task list → complexity analysis → task expansion. Drop into any IDE. Use for Stage 3 planning. |
| **anthropics/skills** | 196k | Official Agent Skills format (SKILL.md pattern). This very file is written in that spirit — reusable, triggerable skill documents. |
| **obra/superpowers** | 319k | Agentic skills framework + software methodology (TDD-first, brainstorming, planning skills). Borrow its discipline skills. |

### 🎨 Stage 4–6: Scaffolding, Architecture, UI

| Repo | ⭐ | Use it for |
|---|---|---|
| **shadcn-ui/ui** | 128k | Copy-paste accessible components (web default). Design language for the web playbook. |
| **alan2207/bulletproof-react** | 36k | The reference architecture for feature-first React apps — folder layout, query/hook patterns. Web playbook architecture follows it. |
| **t3-oss/create-t3-app** | 29k | Typesafe full-stack Next.js scaffold (tRPC/Drizzle/NextAuth). Use when custom backend chosen. |
| **vercel/next-forge** | 7.7k | Production-grade Turborepo template (billing, analytics, monitoring prewired). Use for serious SaaS. |
| **ixartz/SaaS-Boilerplate** | 7.5k | Next.js + Tailwind + shadcn SaaS boilerplate with Stripe, i18n, auth. Use when the brief says "SaaS" and speed matters. |
| **tailwindlabs/tailwindcss** | 98k | Styling foundation (web + NativeWind). |
| **lucide-icons/lucide** | 25k | Default icon system across web and mobile. |
| **motiondivision/motion** | 35k | Animations for web (framer-motion lineage). |
| **tamagui/tamagui** | 14k | Optional cross-platform RN UI kit (alternative to NativeWind in Expo playbook). |
| **gluestack/gluestack-ui** | 5.3k | React + React Native copy-paste components — the "shadcn of RN". Alternative UI kit for Expo. |
| **expo/expo** | 53k | The universal app framework — canonical docs/patterns for the Expo playbook. |
| **VeryGoodOpenSource/very_good_cli** | 2.4k | Opinionated, well-tested Flutter project generator — default Flutter scaffold. |

### ⚙️ Stage 5: Backend, Data, State

| Repo | ⭐ | Use it for |
|---|---|---|
| **supabase/supabase** | 115k | Default backend: Postgres + Auth + Storage + Realtime + RLS. |
| **trpc/trpc** | 40k | End-to-end typesafe APIs when full control is needed. |
| **drizzle-team/drizzle-orm** | 36k | Typesafe SQL ORM (Postgres default). |
| **colinhacks/zod** | 44k | Validation single-source-of-truth; infer TS types from schemas. |
| **pmndrs/zustand** | 58k | Client state (web + RN). |
| **TanStack/query** | 50k | Server state, caching, infinite scroll, optimistic updates. |
| **pocketbase/pocketbase** | 61k | One-file realtime backend — lean/self-host choice. |

### 🤖 Stage 9: Autonomous Fixing & Code Review

| Repo | ⭐ | Use it for |
|---|---|---|
| **All-Hands-AI/OpenHands** | 93k | Autonomous dev agent that takes an issue and ships a PR — the model for the bug-fix loop. |
| **SWE-agent/SWE-agent** | 20k | Takes a GitHub issue and automatically fixes it. Use for triaging failing E2E tests. |
| **BloopAI/vibe-kanban** | 28k | Orchestrate multiple coding agents on a task board — parallel feature agents. |
| **cline/cline** | 71k | Autonomous coding agent (IDE extension/CLI) — one of the IDE runtimes this system targets. |
| **The-PR-Agent/pr-agent** | 16k | Automated PR review: analyze, improve, security check. Wire into CI. |
| **anthropics/claude-code** | 156k | Terminal agent runtime. **google-gemini/gemini-cli** (108k) is the equivalent Gemini runtime. |
| **browser-use/browser-use** | 121k | AI browser agents — for UI-exploration smoke tests and scraping setup. |

### 🔒 Stage 8: Security

| Repo | ⭐ | Use it for |
|---|---|---|
| **OWASP/CheatSheetSeries** | 34k | Concrete secure-implementation recipes (auth, sessions, inputs…). |
| **OWASP/ASVS** | 3.8k | The verification standard — Security Gate is scored against ASVS L1+. |
| **semgrep/semgrep** | 17.7k | Static security/lint analysis — run in CI at Stage 8. |
| **google/osv-scanner** | 11.5k | Dependency vulnerability scanning — run on every build. |
| **aquasecurity/trivy** | 39k | Container/IaC/secrets scanning when self-hosting. |

### 🧪 Testing & 🚀 Deploy

| Repo | ⭐ | Use it for |
|---|---|---|
| **microsoft/playwright** | 100k | Web E2E (auth flow, critical journeys, screenshots). |
| **mobile-dev-inc/Maestro** | 16k | Painless mobile E2E flows (launch → login → core action). |
| **getsentry/sentry** | 45k | Error tracking + performance on all platforms. |
| **coollabsio/coolify** | 66k | Self-hosted PaaS (your own Vercel) when the budget is lean. |

> **Rule:** the agent names which registry repos it used in `BUILD_REPORT.md`.

### 🔥 POWER ARSENAL — specialist force-multipliers (wired into stages)

| Repo | ⭐ | Role | Wired into |
|---|---|---|---|
| **nextlevelbuilder/ui-ux-pro-max-skill** | 151k | Design-intelligence skill: professional UI/UX reasoning across platforms — designer-grade layout/color/typography decisions | Stage 6 — **UI foundation now runs through this skill** before tokens are written |
| **KeygraphHQ/shannon** | 52k | AI pentester: analyzes source, finds attack vectors, pentests web apps & APIs | Stage 8 — **Security Gate second pass** + Stage 9 bug fixing |
| **AIshihzong/awesome-reverse-engineer-anything** | 0.8k | Curated cases for REA (Reverse Engineer Anything) — reverse-engineer websites, apps, binaries, APIs | Stage 0–1 research + Stage 9 — when the bug/behavior lives in a 3rd-party app, binary, or undocumented API. REA MCP tooling is available in this workspace. |
| **reacher-z/Awesome-REA** | 3k | Curated RE tools, case studies, papers | Backup reference for Stage 9 REA work |
| **WorldFlowAI/everything-claude-code** | 6.5k | Complete Claude Code toolkit: agents, commands, skills, rules, hooks | Runtime setup — install these agents/hooks when driving Claude Code |
| **Kargatharaakash/stitch-mcp** | 0.1k | Universal MCP for Google Stitch — connect AI agents to Stitch UI designs | Stage 6 — generate the visual design in Google Stitch, then implement from it |
| **bergside/awesome-design-skills** | 3.7k | 67 DESIGN.md / SKILL.md design skill files extending the Google Stitch methodology | Stage 6 — pick the matching DESIGN.md as the design brief |

### Power-Arsenal integration rules
1. **UI stage order (Stage 6):** `ui-ux-pro-max-skill` provides the design intelligence → if Stitch MCP is available, generate/verify the visual direction in Stitch → write design tokens from that → implement with the platform playbook.
2. **Security Gate (Stage 8) is now two passes:** Pass 1 = checklist + Semgrep/OSV-Scanner (Section 10). Pass 2 = **Shannon** pentest of auth, API endpoints, and data flows. Ship only when both pass.
3. **Bug-fix escalation ladder (Stage 9):** reproduce → fix directly → if stuck, consult REA (reverse-engineer the misbehaving dependency/binary/API) → if security-related, run Shannon on the affected flow.
4. **Reverse-engineering use in planning:** when the brief says "like app X" and X is closed-source, use REA to study X's public app/API surface before writing the spec.

---

<a name="web"></a>
## 5. PLAYBOOK A — WEB APP / SAAS (TypeScript / Next.js)

### Structure (Bulletproof-React style)
```
src/
├── app/                    # App Router: (auth)/(marketing)/(app) route groups
├── components/ui/          # shadcn/ui components (copied, owned, customized)
├── features/[feature]/     # components · hooks · queries · actions · types
├── lib/api/                # typed client, interceptors
├── lib/validations.ts      # ALL Zod schemas — single source of truth
├── lib/constants.ts        # env access, query keys, routes
├── store/                  # Zustand slices
└── providers/              # Query, Theme, Toast providers
```

### Non-negotiables
- Server Components by default; `"use client"` only where interactive.
- Data mutations via Server Actions or typed API routes — never raw `fetch` scattered in components.
- RLS policies for every Supabase table (deny-by-default).
- Zod-validated forms with react-hook-form; errors inline per-field.
- Loading skeletons + empty states + error retry on every async view.
- SEO: metadata, OG images, sitemap for the marketing surface.
- Payments: Stripe webhooks verify signatures; entitlements checked server-side only.

### Seed repositories to scaffold from
`create-t3-app` (custom backend) → `next-forge` (production SaaS) → `ixartz/SaaS-Boilerplate` (fastest SaaS) — in that preference order.

---

<a name="mobile"></a>
## 6. PLAYBOOK B — MOBILE (EXPO / REACT NATIVE)

> Full deep rules live in `EXPO_SKILL.md` and `SKILL.md` (Expo Agent Bible).
> This section is the distilled contract; open those files for complete code.

- Expo Router file-based routing; typed routes on; `(auth)/(onboarding)/(app)` groups with auth guard in `(app)/_layout.tsx`.
- TypeScript strict, zero `any`, types inferred from Zod.
- **Styling: NativeWind** (Tailwind classes) — the EXPO_SKILL.md default; `SKILL.md` StyleSheet pattern allowed for hot paths.
- Zustand (+ immer, MMKV persistence) for client state; TanStack Query for server state; FlashList for all lists.
- `expo-image` for all images; Reanimated 3 for animation; haptics on key actions.
- All native packages via `npx expo install`; permissions with friendly fallback UI.
- Tokens ONLY in `expo-secure-store` (Keychain/Keystore); secrets never prefixed `EXPO_PUBLIC_`.
- API client: sealed `ApiResult<T>`, 401 → token refresh interceptor → logout on failure.
- Every screen: `ScreenWrapper` + skeleton/error/empty states; pull-to-refresh on lists; 44×44 touch targets; a11y props on all interactive elements.
- EAS dev/preview/production profiles; OTA updates; GitHub Actions CI (lint → typecheck → tests → build).
- Scaffold reference: **obytes/react-native-template-obytes** (Expo + TS + Tailwind + EAS + Actions).

---

<a name="flutter"></a>
## 7. PLAYBOOK C — MOBILE (FLUTTER)

> Full deep rules live in `FLUTTER_VIBE_MASTER.md` (9-agent system).
> Distilled contract:

- Feature-first clean architecture: `core/` + `features/[name]/{data,domain,presentation}` + `shared/`.
- Domain layer = pure Dart (freezed entities, zero Flutter imports).
- All async returns `Result<T>` sealed type; sealed `AppException` hierarchy; DTO↔Entity mappers.
- Riverpod code-gen (`@riverpod`), freezed state unions, one use-case class per action.
- go_router with typed route constants, auth redirect guard, `StatefulShellRoute.indexedStack` bottom nav.
- Design tokens: `AppColors`/`AppTypography`/`AppSpacing`; Material 3 `ColorScheme.fromSeed`; light+dark with WCAG AA contrast.
- Widgets: `AppButton` (variants/loading), `AppTextField`, `ShimmerLoader`, `AppErrorWidget`, empty states — all shared, never ad-hoc.
- Responsive: bottom nav (mobile) → Navigation Rail (tablet) → adaptive layout (desktop).
- Secure storage via `flutter_secure_storage`; token-refresh Dio interceptor; release builds `--obfuscate --split-debug-info`.
- Scaffold with **very_good_cli**; flavors dev/staging/prod; Makefile + GitHub Actions.

---

<a name="ui"></a>
## 8. UI AUTO-DESIGN SYSTEM (EYE-PLEASING BY DEFAULT)

When `VIBE: auto`, the agent derives a visual identity from the app's purpose:

| App type | Default direction |
|---|---|
| Finance/productivity | Dark-first, professional; green income / red expense; clean data-viz |
| Social/community | Bold and youthful; large imagery; rounded cards |
| E-commerce | Clean, trustworthy; white base; product photos are the hero; minimal chrome |
| Health/fitness | Dark, energetic; electric accent; big numbers; athletic |
| Meditation/wellness | Soft gradients; rounded everything; slow animations |
| Delivery/food | Warm; orange accent; big photos; fast feel |
| B2B/SaaS | Light-first, navy/indigo accent; dense-but-calm; shadcn defaults |

### Universal UI laws (all platforms)
1. Design tokens first: brand color scale (50–900), surface levels, spacing scale (4/8/12/16/24/32/48), type ramp, radius scale. Never raw hex/px inline.
2. Light + dark theme both required; contrast ≥ WCAG AA.
3. Motion with meaning: 150–400ms, easeOut; enter with fade/slide; feedback on press (scale 0.95–0.98 or haptic). No gratuitous loops.
4. Every interactive element: visible focus state, disabled state, loading state.
5. Empty state = illustration/icon + one-line explanation + action button.
6. Touch targets ≥ 44pt (mobile); keyboard accessible on web.
7. Semantic icons only (Lucide set); consistent 24px grid.
8. Skeletons while loading — never a naked spinner for >300ms operations.
9. Realistic seed content in demos — no lorem ipsum, no gray boxes.

---

<a name="prompts"></a>
## 9. THE PROMPT CONTROL SYSTEM

> Full library lives in `MASTER_PROMPT_GUIDE.md`. The essential control words:

**Phase commands**
```
✅ Plan looks good. Begin Stage 0. Output the complete scaffold — every file.
✅ Stage N complete. Begin Stage N+1 — [name]. Do not skip any file.
```

**The 5 power phrases**
```
1. "Read ALL_IN_ONE_SKILLS.md first and confirm."
2. "Output every file completely — no placeholders, no pseudo-code."
3. "Follow the playbook exactly."
4. "Show the plan before writing any code."
5. "Do not move forward until this stage is complete and working."
```

**The exact switches**

| Want | Say |
|---|---|
| Full output | "Output every file completely — no placeholders" |
| Architecture | "Follow the playbook exactly" |
| Plan first | "Show the full plan before writing any code" |
| One stage | "Build only Stage N. Stop when complete" |
| No creep | "Build only what I described. Do not add unrequested features" |
| Real data | "Use realistic placeholder data. No lorem ipsum" |
| Self-check | "Before continuing, run the stage checklist and fix all failures" |

**Never say:** "Build me an app" / "Make it look nice" / "You know what to do" —
always fill the App Brief Template (Activation block at top of this file).

**Bug-fix template**
```
Bug on [Screen]: when I [action], [wrong thing] happens.
Expected: [correct thing]. Fix following the playbook. Show the complete fixed file.
```

---

<a name="security"></a>
## 10. SECURITY GATE (MANDATORY — BLOCKS STAGE 10)

The agent must verify **ALL** before shipping. Run Semgrep + OSV-Scanner in CI; score against OWASP ASVS L1.

```
SECRETS & STORAGE
[ ] No hardcoded keys/secrets/passwords anywhere — grep the repo
[ ] .env in .gitignore; .env.example has placeholders only
[ ] Server-only secrets never exposed to client bundle (no NEXT_PUBLIC/EXPO_PUBLIC leakage)
[ ] Auth tokens ONLY in OS secure storage (Keychain/Keystore/EncryptedSharedPreferences)
[ ] Logout wipes ALL storage (secure + cache + prefs)

AUTH & SESSIONS
[ ] Password policy enforced server-side; rate limiting on auth endpoints
[ ] Token refresh implemented; invalid sessions redirect to login
[ ] Biometric option (if sensitive data) with PIN/password fallback
[ ] OAuth redirect URIs validated; deep links validated (no open redirect)

API & DATA
[ ] HTTPS only; no cleartext traffic (iOS ATS + Android network security config)
[ ] Authorization checked server-side on EVERY endpoint (never trust the client)
[ ] DB: RLS deny-by-default (Supabase) / parameterized queries only
[ ] Zod-validated inputs at every boundary; outputs typed
[ ] File uploads: type + size limits; served from safe origin

CLIENT HARDENING
[ ] Web: CSP headers, X-Frame-Options, secure cookies, CSRF protection
[ ] Android release: R8/ProGuard (RN/Flutter) or obfuscation
[ ] iOS: ATS configured, privacy strings for every permission used
[ ] No console.log of sensitive data in release builds
[ ] Dependency scan clean (osv-scanner); Semgrep no HIGH findings
```

A failed gate = agent must fix, re-run, and only then continue. **No exceptions.**

---

<a name="testfix"></a>
## 11. TEST · FIX · POLISH LOOP

```
LOOP (max 5 iterations):
1. Typecheck + lint + static analysis  → fix all errors (zero any)
2. Unit tests (validation schemas 100%, hooks, use-cases 90%+)
3. E2E critical journeys:
     Web  → Playwright: signup → login → core action → logout
     RN   → Maestro:    launch → login → core action
     Flutter → integration_test equivalents
4. Visual pass: screenshot every screen in light+dark, small+large viewport;
   fix layout overflow, contrast, touch-target violations
5. Anything red → autonomous fix loop (OpenHands/SWE-agent pattern:
   reproduce → isolate → minimal fix → re-run) → repeat until green
```

Polish targets before handover: 60fps lists, image caching, offline-safe reads, keyboard avoidance, deep links verified, OTA/update channel set.

---

<a name="deploy"></a>
## 12. DEPLOY & HANDOVER

| Target | Path |
|---|---|
| Web/SaaS | Vercel (default) or **Coolify** self-host; env secrets set in dashboard; custom domain + SSL |
| Expo mobile | `eas build` → `eas submit` (TestFlight / Play internal track first); OTA for JS fixes |
| Flutter mobile | Fastlane → TestFlight / Play Console; flavors wired |
| Backend | Supabase project migrated (CI migration step); production keys in hosting secrets |

### BUILD_REPORT.md (generated at Stage 10, always)
```markdown
# BUILD REPORT — [App Name]
Generated: [timestamp]
## What Was Built — stages 0–10 with ✅
## Stack & Why — decision-engine rationale + registry repos used
## File Stats — files, LOC, tests passing, coverage
## How To Run — local dev, prod deploy, credentials locations
## Security Gate — result + scanner outputs
## Known Limitations — honest list
## Next Steps — e.g. "add real Stripe keys", "submit to stores"
```

### Handover package (user receives)
1. Repository with clean git history and README
2. `BUILD_REPORT.md` + `docs/` (vision, PRD, contracts)
3. One-command local run + deploy instructions
4. Seed credentials for a test account
5. "How to add a feature" guide (pointing at the playbook pattern)

---

<a name="checklist"></a>
## 13. MASTER BUILD CHECKLIST

```
SPEC & PLAN
[ ] Vision doc + PRD + data models approved
[ ] Task graph with dependencies; CONTRACTS.md maintained
[ ] Stack chosen by decision engine, rationale recorded

ARCHITECTURE
[ ] Feature-first structure; zero cross-feature imports
[ ] Types from schemas (Zod / freezed); strict mode; zero any
[ ] All async paths return sealed results (ApiResult<T> / Result<T>)
[ ] Client state (Zustand/Riverpod) vs server state (Query) separated

UI / UX
[ ] Design tokens + light/dark themes; WCAG AA contrast
[ ] Skeletons / error-retry / empty states on every async view
[ ] A11y labels & roles on all interactive elements; 44pt targets
[ ] Responsive: phone / tablet / desktop where applicable
[ ] Motion tuned; haptics on key actions (mobile)

SECURITY GATE
[ ] Section 10 — ALL boxes checked; Semgrep + OSV clean

TESTING
[ ] Unit + widget/component tests green; coverage targets met
[ ] E2E critical journeys green (Playwright / Maestro)
[ ] Visual pass light+dark done

DEVOPS & SHIP
[ ] CI: lint → typecheck → test → scan → build (GitHub Actions)
[ ] Deploy target live; monitoring (Sentry) wired
[ ] BUILD_REPORT.md generated; handover package delivered
```

---

## 📎 COMPANION FILES (deep dives — load when the chosen playbook matches)

| File | Load when |
|---|---|
| `EXPO_SKILL.md` | Playbook B chosen (Expo multi-agent deep build) |
| `SKILL.md` (Expo Agent Bible) | Playbook B — per-rule coding bible |
| `FLUTTER_VIBE_MASTER.md` | Playbook C chosen (Flutter 9-agent deep build) |
| `MASTER_PROMPT_GUIDE.md` | Driving any agent — 12 app-type brief templates |

---

*ALL-IN-ONE SKILLS · 2026 Edition*
*Vision: speak an idea → receive a production-ready, eye-pleasing, secure product.*
*This file is the single source of truth. The agent treats it as immutable law.*
