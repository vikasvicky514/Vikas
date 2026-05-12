# Agent Guide

This file contains project-specific information for AI coding agents working on this codebase. Read this first before making any changes.

## Project Overview

This is a **fullstack TypeScript application** built with Vite, React 19, tRPC 11, Hono, and Drizzle ORM. The codebase contains **two overlapping frontends** in a transitional state:

1. **Portfolio Site** (currently active at `/`) — A 3D cinematic personal portfolio for "Vikas Rapolu" with WebGL backgrounds, custom cursor, kinetic typography, and section-based scrolling.
2. **Notes / Knowledge-Base App** (full backend + component infrastructure present, but not currently routed in `App.tsx`) — A wiki-style Markdown note-taking application with `[[link]]` support, D3 force-directed graph visualization, live moon-phase widget, and per-user persistence.

The backend serves both: tRPC routers for auth (`auth.me`, `auth.logout`) and notes (`notes.list`, `notes.get`, `notes.create`, `notes.update`, `notes.delete`, `notes.deleteMany`) are fully implemented and operational. The notes app components (`NoteEditor`, `Sidebar`, `GraphView`, `MoonPhase`, etc.) exist under `src/components/` but are not imported into the current `App.tsx` route tree.

> **Agent guideline:** Do not assume the notes UI is dead code. It is a dormant feature set. If asked to re-enable it, wire the notes pages back into `App.tsx` routes rather than deleting components.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | React 19 + TypeScript |
| Build Tool | Vite 7 |
| Router | React Router v7 (`react-router`) |
| Styling | Tailwind CSS v3 + shadcn/ui (New York style) |
| State / Data | tRPC 11 + TanStack Query v5 + superjson |
| Backend Framework | Hono 4 (Node.js adapter) |
| API Protocol | tRPC 11 with fetch adapter |
| ORM | Drizzle ORM 0.45 |
| Database | MySQL (via `mysql2`; PlanetScale-compatible mode) |
| Auth | Kimi OAuth 2.0 (`jose` for JWT verification) |
| 3D / Animation | `@react-three/fiber`, `@react-three/drei`, `three`, `framer-motion`, `gsap` |
| Data Viz | D3.js v7 (`d3`, `d3-force`) |
| Markdown | `react-markdown` + `remark-gfm` |
| Forms | `react-hook-form` + `@hookform/resolvers` + `zod` |
| Testing | Vitest 4 (configured for `api/**/*.test.ts` and `api/**/*.spec.ts`) |

## Project Structure

```
.
├── api/                    # Backend entry point, tRPC routers, auth, queries
│   ├── boot.ts             # Hono app bootstrap; mounts tRPC and OAuth callback
│   ├── router.ts           # Root tRPC router (auth, notes, ping)
│   ├── middleware.ts       # tRPC init, public/authed/admin procedures
│   ├── context.ts          # tRPC context builder (optional auth)
│   ├── auth-router.ts      # tRPC auth routes (me, logout)
│   ├── notes-router.ts     # tRPC CRUD for notes + STARTER_NOTES seeding
│   ├── kimi/               # Kimi OAuth implementation
│   ├── lib/                # Server utilities (env, cookies, http, vite)
│   └── queries/            # Drizzle query helpers (connection.ts, users.ts)
├── contracts/              # Shared server/client types and constants
│   ├── constants.ts        # Session cookie name, error messages, paths
│   ├── types.ts            # Re-exports db schema types + AppError
│   └── errors.ts           # Typed error factory (badRequest, unauthorized, ...)
├── db/                     # Database schema, migrations, seed
│   ├── schema.ts           # Drizzle MySQL schema (users, notes)
│   ├── relations.ts        # Drizzle relations (currently empty stub)
│   ├── migrations/         # Drizzle Kit migration output
│   └── seed.ts             # Standalone seed script for starter notes
├── src/                    # React frontend
│   ├── App.tsx             # Root router (currently Portfolio + Login + 404)
│   ├── main.tsx            # Entry point (StrictMode + BrowserRouter + TRPCProvider)
│   ├── config.ts           # **Client UI config**: titles, labels, backgrounds, starterNotes
│   ├── store.ts            # localStorage fallback for unauthenticated note usage
│   ├── types.ts            # Shared frontend types (Note, GraphNode, GraphEdge)
│   ├── const.ts            # LOGIN_PATH constant
│   ├── components/         # React components
│   │   ├── ui/             # shadcn/ui primitives (Button, Card, Dialog, etc.)
│   │   ├── NoteEditor.tsx  # Markdown editor + preview (dormant)
│   │   ├── Sidebar.tsx     # Notes list sidebar (dormant)
│   │   ├── GraphView.tsx   # D3 force-directed graph (dormant)
│   │   ├── FluidBackground.tsx, MoonlitRipple.tsx, RainOnGlass.tsx, FlowField.tsx
│   │   ├── HeroSection.tsx, SkillsSection.tsx, ProjectsCarousel.tsx, ContactSection.tsx
│   │   ├── Navigation.tsx, CustomCursor.tsx, KineticTypography.tsx
│   │   └── MoonPhase.tsx   # Real-time moon phase canvas widget (dormant)
│   ├── hooks/              # Custom hooks (useAuth.ts, useNotes.ts, use-mobile.ts)
│   ├── pages/              # Route pages (Home.tsx, Login.tsx, NotFound.tsx)
│   ├── providers/          # TRPCProvider (tRPC + React Query setup)
│   ├── lib/                # Frontend utilities (cn helper from shadcn)
│   └── utils/              # linkParser.ts (wiki-link extraction)
├── public/                 # Static assets
├── .backend-features.json  # Declares ["auth", "db"]
├── drizzle.config.ts       # Drizzle Kit config (MySQL)
├── vite.config.ts          # Vite config with Hono dev server plugin
├── vitest.config.ts        # Vitest config (node env, api tests only)
├── tailwind.config.js      # Tailwind v3 config with shadcn theme tokens
├── eslint.config.js        # ESLint flat config (TS + React Hooks + Refresh)
└── Dockerfile              # Multi-stage Node 20 Alpine build
```

## Path Aliases

Configured in both `vite.config.ts` and `tsconfig.json`:

- `@/` → `./src/`
- `@contracts/` → `./contracts/`
- `@db/` → `./db/`
- `db/` → `./db/` (Vite only)

## Build & Dev Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server (port 3000). Hono backend is served via `@hono/vite-dev-server` from `api/boot.ts`. |
| `npm run build` | Production build. Bundles frontend to `dist/public/` and bundles `api/boot.ts` with esbuild to `dist/`. |
| `npm run start` | Run production server: `NODE_ENV=production node dist/boot.js`. |
| `npm run preview` | Preview the production build via Vite. |
| `npm run check` | Run TypeScript project references build (`tsc -b`). |
| `npm run lint` | Run ESLint. |
| `npm run format` | Run Prettier across the repo. |
| `npm run test` | Run Vitest in CI mode (`vitest run`). |
| `npm run db:generate` | Generate Drizzle migrations. |
| `npm run db:migrate` | Run Drizzle migrations. |
| `npm run db:push` | Push schema changes directly (development). |

## Environment Variables

Copy `.env.example` to `.env` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | MySQL connection string (`mysql://user:pass@host:port/db`) |
| `APP_ID` | Yes | Kimi OAuth application ID |
| `APP_SECRET` | Yes | Kimi OAuth application secret (used for JWT signing) |
| `VITE_KIMI_AUTH_URL` | Yes | Kimi OAuth server URL (exposed to browser) |
| `VITE_APP_ID` | Yes | OAuth app ID (exposed to browser) |
| `KIMI_AUTH_URL` | Yes | Kimi OAuth server URL (backend) |
| `KIMI_OPEN_URL` | Yes | Kimi Open Platform URL |
| `OWNER_UNION_ID` | No | Union ID granted `admin` role on first login |

## Database Schema

Defined in `db/schema.ts` using Drizzle ORM MySQL core:

- **`users`** — `id` (serial PK), `unionId` (unique), `name`, `email`, `avatar`, `role` (enum: `user` | `admin`), `createdAt`, `updatedAt`, `lastSignInAt`
- **`notes`** — `id` (serial PK), `userId` (bigint unsigned FK), `title`, `content`, `tags` (json), `source`, `createdAt`, `updatedAt`

> **Foreign key rule:** Columns referencing a `serial()` PK must use `bigint("col", { mode: "number", unsigned: true }).notNull()`.

Database connection is singleton-patterned in `api/queries/connection.ts` using `drizzle(..., { mode: "planetscale", schema: fullSchema })`.

## Authentication Flow

1. User clicks **Sign in with Kimi** on `/login`.
2. Frontend redirects to Kimi OAuth authorize URL with `client_id`, `redirect_uri`, `state` (base64-encoded redirect URI).
3. Kimi redirects back to `/api/oauth/callback` with `code`.
4. Backend exchanges `code` for tokens, verifies access token via JWKS, fetches user profile from Kimi Open API.
5. User is upserted into `users` table (`role` defaults to `user`; `OWNER_UNION_ID` gets `admin`).
6. A session JWT is signed and set as `kimi_sid` httpOnly cookie.
7. tRPC `auth.me` returns the DB user object on subsequent requests.

Session cookie: `kimi_sid`, max-age 365 days. Verified via `authenticateRequest` in tRPC context.

## Notes App Backend Behavior

- `notes.list` returns all notes for the authenticated user, ordered by `updatedAt` desc.
- **Auto-seeding:** If a user has zero notes, the server inserts the `STARTER_NOTES` array from `api/notes-router.ts` automatically.
- `notes.get` / `create` / `update` / `delete` / `deleteMany` are all scoped to `ctx.user.id`.

## Configuration Conventions

There are **two separate config sources** for notes content. Do not mix them up:

1. **`src/config.ts`** — Client-side config. Controls:
   - Site title / description / language
   - Header labels, sidebar strings, editor strings, graph strings
   - Background modes (`solid`, `silk`, `moonlit`, `rain`) and solid color palette
   - Moon phase labels
   - `starterNotes` — used for **unauthenticated** visitors and `localStorage` fallback

2. **`api/notes-router.ts`** — Server-side `STARTER_NOTES` array. This is the content auto-seeded into **MySQL** for each new user on first login.

> **Agent guideline:** When editing UI copy or background settings, change `src/config.ts`. When editing the seeded database content for new users, change `api/notes-router.ts`. Do not modify component logic for copy changes.

## Code Style Guidelines

- **TypeScript:** Strict mode enabled. Use explicit types for function parameters and return values.
- **Imports:** Prefer path aliases (`@/components/ui/button`, `@contracts/constants`).
- **React:** Functional components with hooks. The project uses React 19.
- **Styling:** Tailwind utility classes for layout and theming. shadcn/ui primitives for forms, dialogs, menus, etc.
- **Colors:** The design system uses CSS variables mapped in `tailwind.config.js` (`--background`, `--foreground`, `--primary`, etc.). Dark mode is default (`darkMode: ["class"]`).
- **Backend:** tRPC routers are co-located in `api/`. Use `publicQuery` for unauth endpoints, `authedQuery` for auth-required endpoints, and `adminQuery` for admin-only endpoints.

## Testing

- **Test runner:** Vitest
- **Environment:** Node
- **Test location:** `api/**/*.test.ts` and `api/**/*.spec.ts`
- **Current state:** No test files exist yet. The `vitest.config.ts` is configured and `npm run test` will run the suite when tests are added.

## Deployment

- **Docker:** Multi-stage Dockerfile included. Uses Node 20 Alpine. Exposes port 3000.
- **Production start:** `npm run start` runs `node dist/boot.js`, which serves static files from `dist/public/` via `serveStaticFiles` and starts the Hono Node server.
- **Build output:**
  - Frontend → `dist/public/`
  - Backend → `dist/boot.js` (bundled by esbuild as ESM)

## Security Considerations

- Session tokens are **httpOnly** cookies. Cookie options (`secure`, `sameSite`) are derived from request headers in `api/lib/cookies.ts`.
- Body size limit is set to **50 MB** in Hono (`bodyLimit`).
- OAuth `state` is base64-encoded redirect URI (not a random nonce).
- All note mutations are strictly user-scoped via `eq(notes.userId, ctx.user.id)`.
- `OWNER_UNION_ID` is the only elevation path to `admin` role.

## Agent Quick Reference

| Task | File(s) to touch |
|------|------------------|
| Add a new tRPC route | `api/router.ts` + new router file in `api/` |
| Add a new DB table | `db/schema.ts` + run `npm run db:push` |
| Change UI text / backgrounds | `src/config.ts` |
| Change server starter notes | `api/notes-router.ts` (top `STARTER_NOTES` array) |
| Change auth logic | `api/kimi/auth.ts`, `api/middleware.ts` |
| Change theme colors | `tailwind.config.js` + `src/index.css` CSS variables |
| Add a new page/route | `src/pages/*.tsx` + `src/App.tsx` route table |
| Add a shadcn component | Use shadcn CLI (if available) or copy into `src/components/ui/` |

---

*Last updated: 2026-05-12*
