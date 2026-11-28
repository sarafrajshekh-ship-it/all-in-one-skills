# Contributing to All-In-One Skills

Thank you for contributing! This project welcomes improvements to templates, platform support, agent logic, and documentation.

## How to Contribute

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feat/your-feature`
3. **Make changes** with clear, focused commits
4. **Test locally**: `npm link` and run commands
5. **Push and open PR**

## Areas to Contribute

| Area | Files | Examples |
|------|-------|----------|
| **New templates** | `src/generators/templates/` | Add Flutter, Tauri, SvelteKit, FastAPI |
| **Platform support** | `src/build/pipeline.js` | Add Railway, Render, Fly.io, Cloudflare |
| **Agent improvements** | `src/agents/` | Better parsing, task division, validation |
| **Security** | `.github/workflows/` | Additional scans, supply chain checks |
| **Documentation** | `docs/`, `README.md` | Guides, examples, API docs |

## Code Style

- ES Modules not required — CommonJS is fine
- No external AI API dependencies (keep it local/offline-first)
- Error handling: fail fast with clear messages
- Security: never log tokens, sanitize inputs

## Testing

```bash
# Run CLI smoke tests
node src/index.js --help
node src/index.js init "test app" --dry-run
node src/index.js build --platform web --dry-run
node src/index.js token store -s test -t abc
node src/index.js token get -s test
```

## Commit Convention

- `feat:` new feature/template
- `fix:` bug fix
- `docs:` documentation only
- `refactor:` code restructuring
- `security:` security improvement

## License

By contributing, you agree your contributions are licensed under MIT.