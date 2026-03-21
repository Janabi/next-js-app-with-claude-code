# CLAUDE.md

We are building the app described in @SPEC.md. Read that file for general architectural tasks or to double-check exact database structure, tech stack, or application architecture.

Keep your replies extremely concise and focus on conveying the key information. No unnecessary fluff, no long code snippets.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun dev          # Start dev server
bun build        # Build for production
bun start        # Start production server
bun lint         # Run ESLint
```

> **Package manager:** Use `bun` (not `npm` or `yarn`) for all installs and script execution.

## Project Goal

This is a production-ready note-taking app defined in [SPEC.md](SPEC.md). The app is in early scaffold phase — only the home page exists so far.

## Planned Tech Stack

| Concern | Choice |
|---|---|
| Runtime / package manager | Bun |
| Framework | Next.js 16 (App Router, TypeScript) |
| UI | Tailwind CSS v4 + shadcn/ui |
| Database | PostgreSQL with Prisma ORM |
| Auth | better-auth |
| Validation | Zod |
| Editor | Tiptap (already installed) |
| State | React Server Components; TanStack Query only if needed |
| API | Server actions (pick one approach and stay consistent) |
| Testing | Vitest + Playwright |

## Architecture

- **App Router** — all routes under `app/`. Prefer server components for data loading; use server actions for mutations.
- **Business logic** — keep separate from UI components (e.g. `lib/` for db access, `actions/` for server actions).
- **Auth** — better-auth manages `user`, `session`, `account`, and `verification` tables. Do not deviate from its required schema.
- **Data model** — `Note` (with `isPinned`, `isTrashed`), `Tag`, and `NoteTag` join table. See [SPEC.md](SPEC.md) for full column definitions.
- **Strict TypeScript** throughout — no `any`, no placeholders.
