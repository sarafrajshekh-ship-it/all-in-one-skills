# All-In-One Skills

**Turn natural language ideas into production-ready apps — mobile, web, SaaS, games — with one CLI.**

[![npm version](https://img.shields.io/npm/v/all-in-one-skills)](https://www.npmjs.com/package/all-in-one-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Security](https://github.com/sarafrajshekh-ship-it/all-in-one-skills/actions/workflows/security.yml/badge.svg)](https://github.com/sarafrajshekh-ship-it/all-in-one-skills/actions/workflows/security.yml)

---

## What This Does

You describe your app in plain language:

> "Build a todo app with React Native, Firebase auth, and push notifications"

And this CLI:

1. **Parses** your idea → extracts project type, platform, features, tech stack
2. **Scaffolds** a complete, runnable starter project (not a template — real code)
3. **Runs CI/CD** → lint, test, build, sign, deploy to App Store / Play Store / Vercel / Netlify / Docker
4. **Manages secrets** → AES-256 encrypted token storage for API keys, credentials

All locally. No cloud dependency. No API keys required to use the tool.

---

## Quick Start

```bash
# Install globally
npm install -g all-in-one-skills

# Or run without installing
npx all-in-one-skills init "build a todo app with react native and firebase"
```

### Commands

```bash
# Parse idea + scaffold project
all-in-one-skills init "your app idea in plain language"
all-in-one-skills init "saas dashboard with nextjs, stripe, postgres" --platform web

# Run full CI pipeline (install → lint → test → build → optional deploy)
all-in-one-skills build --platform ios --deploy
all-in-one-skills build --platform android --deploy
all-in-one-skills build --platform web --deploy

# Deploy to production (after build)
all-in-one-skills deploy --platform vercel --prod
all-in-one-skills deploy --platform netlify --prod
all-in-one-skills deploy --platform docker --prod

# Secure token management (AES-256 encrypted)
all-in-one-skills token store -s github -t ghp_xxx
all-in-one-skills token get -s github
all-in-one-skills token list
all-in-one-skills token delete -s github

# Browse skill guides
all-in-one-skills skills
all-in-one-skills guides
```

---

## Repository Structure

```
all-in-one-skills/
├── src/
│   ├── index.js                 # CLI entry point
│   ├── agents/                  # AI agent layer (rule-based, no external APIs)
│   │   ├── parser.js            # Natural language → structured spec
│   │   ├── task-divider.js      # Spec → parallelizable tasks
│   │   ├── orchestrator.js      # Task execution + hallucination guard
│   │   └── agent-base.js        # Base agent class
│   ├── generators/              # Code scaffolding engine
│   │   ├── scaffold.js          # Main scaffolding logic
│   │   └── templates/           # Project templates
│   │       ├── mobile/          # Expo, React Native
│   │       ├── web/             # React, Next.js
│   │       └── saas/            # Node.js backend
│   ├── build/
│   │   └── pipeline.js          # CI/CD pipeline (multi-platform)
│   └── storage/
│       └── token-manager.js     # AES-256 encrypted token store
├── docs/                        # Skill guides & documentation
│   ├── ALL_IN_ONE_SKILLS.md
│   ├── MASTER_PROMPT_GUIDE.md
│   ├── EXPO_SKILL.md
│   └── FLUTTER_VIBE_MASTER.md
├── mobile/
│   └── BUILD_APK_GUIDE.md
├── game-development/
│   └── GAME_IIMPLEMENTATION.md
├── ui-design/
│   └── ANIMATIONS_ADDED.md
├── .github/workflows/
│   ├── security.yml             # CodeQL, npm audit, gitleaks
│   └── ci-cd.yml                # Automated testing
├── LICENSE
└── package.json
```

---

## Supported Project Types

| Type | Platforms | Templates |
|------|-----------|-----------|
| **Mobile** | iOS, Android | Expo (managed), React Native (bare) |
| **Web** | Browser | React (Vite), Next.js (App Router) |
| **SaaS/Backend** | Server, Serverless | Node.js + Express, API routes |
| **Games** | Mobile, Web | React Native Game Engine, Phaser |

---

## Security

- **Token storage**: AES-256-GCM encryption with PBKDF2 (100k iterations)
- **No plaintext secrets** on disk
- **GitHub Actions**: CodeQL analysis, `npm audit`, gitleaks secret scanning on every push
- **Dependencies**: Pinned, audited, minimal attack surface

---

## Installation Methods

### Global (recommended)
```bash
npm install -g all-in-one-skills
all-in-one-skills --help
```

### NPX (no install)
```bash
npx all-in-one-skills init "my app idea"
```

### From Source
```bash
git clone https://github.com/sarafrajshekh-ship-it/all-in-one-skills.git
cd all-in-one-skills
npm install
npm link
```

---

## Requirements

- **Node.js** ≥ 18
- **npm** ≥ 9
- **For iOS builds**: macOS + Xcode + CocoaPods
- **For Android builds**: Android Studio + SDK + Gradle
- **For Expo**: `npm install -g eas-cli`

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) — PRs welcome for new templates, platform support, or agent improvements.