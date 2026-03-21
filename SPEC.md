# Note-Taking App — Project Specification

> You are a senior full-stack engineer. Build a production-ready note-taking web app using Bun + Next.js.

## Goal

Create a modern full-stack note-taking app that users can run locally and extend later.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Runtime / package manager | Bun |
| Framework | Next.js (App Router, TypeScript) |
| UI | Tailwind CSS + shadcn/ui |
| Database | PostgreSQL with Prisma ORM |
| Auth | better-auth |
| Validation | Zod |
| State / data fetching | React Server Components where suitable; TanStack Query only if needed |
| Editor | Markdown-based note editor with live preview |
| API | Next.js route handlers / server actions |
| Testing | Vitest + Playwright |
| Lint / format | ESLint + Prettier |
| Deployment | Vercel or Docker (local) |

---

## Core Product Requirements

### 1. User Authentication

- Sign up, sign in, sign out
- Protected dashboard

### 2. Notes

- Create, read, update, delete notes
- Autosave while editing (debounced)
- Rich markdown support with live preview
- Pin / unpin notes
- Soft delete with trash page and restore
- Search notes by title / content
- Filter by: pinned, recent, trashed
- Sort by: updated date, created date, title

### 3. Tags

- Create and assign tags to notes
- Filter notes by tags

### 4. UX

- Clean responsive layout
- Sidebar with navigation
- Empty states, loading states, error states
- Toast feedback for actions
- Accessible components
- Dark mode

### 5. Security & Reliability

- Server-side authorization checks
- Input validation
- Safe error handling
- Rate-limit sensitive auth endpoints where practical

### 6. Developer Experience

- Clear folder structure
- Seed script with demo data
- `.env.example` file
- README with Bun commands and setup instructions

---

## Data Model

### Auth Tables (managed by better-auth)

better-auth requires the following tables. Do not deviate from this schema.

#### `user`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| name | string | Display name |
| email | string | Unique |
| emailVerified | boolean | |
| image | string | Optional |
| createdAt | Date | |
| updatedAt | Date | |

#### `session`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| userId | string | FK → user.id |
| token | string | Unique |
| expiresAt | Date | |
| ipAddress | string | Optional |
| userAgent | string | Optional |
| createdAt | Date | |
| updatedAt | Date | |

#### `account`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| userId | string | FK → user.id |
| accountId | string | Provider account ID (or userId for credential accounts) |
| providerId | string | e.g. `"credential"`, `"google"` |
| accessToken | string | Optional |
| refreshToken | string | Optional |
| accessTokenExpiresAt | Date | Optional |
| refreshTokenExpiresAt | Date | Optional |
| scope | string | Optional |
| idToken | string | Optional |
| password | string | Optional (hashed; used for email/password auth) |
| createdAt | Date | |
| updatedAt | Date | |

#### `verification`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| identifier | string | |
| value | string | |
| expiresAt | Date | |
| createdAt | Date | |
| updatedAt | Date | |

### Application Tables

#### `Note`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| userId | string | FK → user.id |
| title | string | |
| content | string | Markdown |
| isPinned | boolean | Default false |
| isTrashed | boolean | Default false |
| createdAt | Date | |
| updatedAt | Date | |

#### `Tag`

| Column | Type | Notes |
|---|---|---|
| id | string | Primary key |
| userId | string | FK → user.id |
| name | string | |
| createdAt | Date | |

#### `NoteTag` (join table)

| Column | Type | Notes |
|---|---|---|
| noteId | string | FK → Note.id |
| tagId | string | FK → Tag.id |

---

## Architecture Expectations

- Use Next.js App Router cleanly
- Prefer server components for initial data loading
- Use server actions or route handlers for mutations — pick one approach and stay consistent
- Keep business logic separated from UI
- Create reusable components
- Keep the codebase simple, maintainable, and realistic for a solo developer project

---

## Deliverables

1. Full project structure
2. Complete source code for all important files
3. Prisma schema
4. Auth setup (better-auth)
5. Database access layer
6. API / server actions for all CRUD operations
7. UI pages and components
8. Seed script
9. README with exact Bun setup and run instructions
10. `.env.example`

---

## Implementation Guidelines

- Initialize the project in a way that works with Bun
- Use strict TypeScript throughout
- Avoid overengineering
- Write idiomatic, current Next.js code
- Do not leave placeholders like "implement later"
- Provide complete working files, not partial snippets
- For long files, output them one by one with clear filenames

---

## Nice-to-Have Features

- Debounced autosave
- Keyboard shortcuts
- Note word count
- Recent notes section
- Basic dashboard stats

---

## Output Format

1. Show the proposed folder structure first
2. Output each file one by one in fenced code blocks with the file path as a heading
3. End with setup commands using Bun and local database instructions

---

## Runability Checklist

The app must work after these steps:

1. Install dependencies with Bun
2. Set up environment variables
3. Run Prisma migrate and seed
4. Start the dev server

Ensure all imports are consistent and all referenced files actually exist. Make reasonable choices where unspecified, but keep everything cohesive and runnable.
