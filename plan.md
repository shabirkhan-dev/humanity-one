# Humanity One — Project Plan

Date: 2026-07-20
Status: living document. Vision and domains below; implementation follows in phases on the Starter kit base.

---

## 1. What we are building

**Humanity One** is a STEM-focused learning and intelligence platform. The long-term centerpiece is an **LLM heavily trained on domain-specific knowledge**: coding, mathematics, and science.

### 1.1 Core domains

| Domain | Focus |
| --- | --- |
| **Coding** | Languages, algorithms, debugging, software craft |
| **Mathematics** | Theory, proofs, problem sets, intuition |
| **Science** | Concepts, experiments, applied reasoning |
| **Platform** | Web + mobile clients, progress, curricula |
| **Model** | STEM-specialized LLM (future milestone) |

### 1.2 Target experience

> Ask a STEM question → get domain-grounded reasoning → practice, build, and track progress across coding, math, and science.

---

## 2. Where we are today

**Maturity: Starter kit scaffold.** Web, mobile, API, docs, CI, and Docker are in place. STEM product modules and the domain LLM are **not implemented yet**.

### 2.1 Implemented (platform)

- Bun + Turborepo monorepo with Next.js, Expo, NestJS, Fumadocs
- Auth spine, shared UI, Lefthook, Biome, architecture checks, CI/CD
- Docker Compose and Dev Container

### 2.2 Planned (product)

- STEM learning UI (web + mobile)
- Curricula, problem sets, and progress tracking
- Model training pipeline for coding / math / science
- Nest-proxied AI API integration (keys never public)

---

## 3. Near-term milestones

1. **M1 — Learning shell:** auth, docs, course/problem UI scaffold
2. **M2 — Coding track:** exercises, submissions, feedback loop
3. **M3 — Math & science tracks:** structured problem types
4. **M4 — Domain LLM:** trained model integrated via ai-api

---

## 4. What this is not

- Not a general-purpose chatbot
- Not humanitarian aid / NGO ops (name refers to human intellectual growth)
- Not a MOOC marketplace on day one
