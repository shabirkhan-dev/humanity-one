# Humanity One

[![CI](https://github.com/shabirkhan-dev/humanity-one/actions/workflows/ci.yml/badge.svg)](https://github.com/shabirkhan-dev/humanity-one/actions/workflows/ci.yml)
[![Security](https://github.com/shabirkhan-dev/humanity-one/actions/workflows/security.yml/badge.svg)](https://github.com/shabirkhan-dev/humanity-one/actions/workflows/security.yml)

STEM intelligence platform — future domain-trained LLM for coding, math, and science, on a production monorepo.

Built on a **Bun + Turborepo** monorepo (Next.js web, Expo mobile, NestJS API, Fumadocs docs, optional AI and Rust). The STEM learning product and specialized model are rolling out in phases — see [plan.md](plan.md).

> Workspace UI packages use the `@school-os/*` npm scope from the Starter kit. Domain packages will use `@humanity-one/*` as features land.

## Quick start

**Prerequisites**

- [Bun](https://bun.sh) `1.3.13`
- Optional: Docker Compose `v2.20+`, Rust toolchain (for `apps/rust`)

```bash
git clone https://github.com/shabirkhan-dev/humanity-one.git
cd humanity-one
bun install
bun run prepare
bun run dev
```

| App | URL (dev) |
| --- | --- |
| Web | http://localhost:3000 |
| Nest API | http://localhost:4000 |
| Docs | http://localhost:3002/docs |

## What we are building

Humanity One is a **STEM intelligence platform**:

- **Coding** — languages, algorithms, debugging, projects
- **Mathematics** — algebra through advanced topics, proofs, practice
- **Science** — physics, chemistry, biology, applied reasoning

**Future core:** a domain-trained LLM optimized for STEM — not a general-purpose chatbot.

## Root commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start workspace dev servers |
| `bun run build` | Build all apps |
| `bun run lint` / `lint:fix` | Biome + script linters |
| `bun run typecheck` | TypeScript across workspaces |
| `bun run test` / `test:coverage` | Tests + coverage |
| `bun run architecture:check` | Import boundary rules |
| `bun run preflight` | Lint + typecheck + test |

## Documentation

| Doc | Purpose |
| --- | --- |
| [plan.md](plan.md) | Vision, domains, and milestones |
| [PROJECT.md](PROJECT.md) | Monorepo layout and conventions |
| [AGENTS.md](AGENTS.md) | Instructions for AI agents |
| [DESIGN.md](DESIGN.md) | UI design brief |
| `apps/docs` | Fumadocs site |

## License

Dual-licensed under **MIT** or **Apache-2.0**: [LICENSE-MIT](LICENSE-MIT), [LICENSE-Apache-2.0](LICENSE-Apache-2.0).
