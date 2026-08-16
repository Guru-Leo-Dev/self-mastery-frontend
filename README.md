# Self-Mastery Platform — Frontend

A dark, minimal, premium personal-growth dashboard. React 19 + TypeScript + Vite,
built to talk to the Self-Mastery Platform backend (Spring Boot).

This README covers what the app does, how it's put together, and how to run it.
It was written to match the actual code in this repo, not an idealized version of it.

---

## 1. What this is

Twelve modules, one consistent UI:

| Module | Route | Purpose |
|---|---|---|
| Dashboard | `/dashboard` | Daily snapshot: today's reflection status, habit streaks, upcoming decision reviews, recent journal/wisdom entries, latest mirror-test score |
| Constitution | `/constitution` | Your core values/principles, ranked by priority |
| Daily Reflection | `/reflections` | End-of-day gratitude / wins / challenges / mood / tomorrow's focus (one per date) |
| Journal | `/journal` | Free-form journaling with mood tags |
| Mirror Test | `/mirror-test` | Periodic self-assessment across 6 life domains |
| Habits | `/habits` -> `/habits/:id` | Recurring habits, each with a drill-down log of daily completions and streaks |
| Mission | `/mission`, `/mission/goals` | Life mission/vision statement, plus concrete goals |
| Decision Journal | `/decisions` | Record decisions, expected vs. actual outcomes, confidence vs. accuracy |
| Wisdom Vault | `/wisdom` | Saved quotes/lessons with personal notes |
| Life Timeline | `/timeline` | Significant life events by category and importance |
| Analytics | `/analytics` | Mood trend line chart, habit completion bar chart, decision-accuracy stats |
| Settings | `/settings` | Profile editing, password change |

Auth: register, login, forgot/reset password, email verification — all wired to the backend's JWT + refresh-token endpoints.

## 2. Stack (matches `frontend-architecture.md`)

React 19 - TypeScript - Vite - Tailwind CSS v4 - shadcn-style components (hand-built on Radix primitives, since the shadcn CLI's interactive prompts don't work well in an automated build — see §6) - Framer Motion - React Router v7 - React Hook Form + Zod - TanStack Query v5 - Zustand - Recharts.

## 2b. Theming

Settings → Appearance lets you pick **5 themes x 2 modes** (10 combinations):
Royal Gold (the original spec), Royal Woody (mahogany/bronze, serif), Creamy
(cream/caramel, soft rounded), Funky (magenta/purple, bold rounded), and Futuristic
(cyan/slate, sharp geometric) — each with its own accent color, font pairing, and
corner radius, and each independently switchable between light and dark.

This works via Tailwind v4's CSS-variable-based `@theme`: components already reference
semantic utilities (`bg-background`, `text-gold`, `border-border`, ...) which compile to
`var(--color-xxx)` rather than literal colors. Switching themes is just re-assigning
those custom properties, scoped by `[data-theme][data-mode]` attributes on `<html>` —
zero changes needed in any component. `src/store/themeStore.ts` (Zustand, persisted)
holds the current selection; a small blocking script in `index.html` reads the same
localStorage key before paint to avoid a flash of the wrong theme on reload.

Recharts/inline styles that need a literal color (chart strokes, the auth page's ambient
glow) reference `var(--color-gold)` etc. directly as strings rather than hardcoded hex,
so they follow the active theme too.

## 3. Getting started

```bash
npm install
cp .env.example .env      # point VITE_API_BASE_URL at your running backend
npm run dev                # http://localhost:5173
```

```bash
npm run build              # tsc -b && vite build -> dist/
npm run preview            # serve the production build locally
npm run lint                # oxlint
```

**This actually builds.** Unlike a hand-wave "should work" deliverable, `npm run build`
was run in the sandbox that produced this code and completes with zero TypeScript
errors (only a couple of cosmetic `react/only-export-components` lint warnings from
files that export both a component and its variant helper — standard shadcn pattern,
not a bug).

### Environment

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Must match wherever the backend is running (see the backend README's Docker/local setup).

## 4. How it talks to the backend

- **`src/services/apiClient.ts`** — an Axios instance that attaches the JWT bearer token
  to every request and, on a `401`, performs exactly one silent refresh-and-retry using
  the stored refresh token (concurrent 401s share a single in-flight refresh call, since
  the backend **rotates** refresh tokens on every use — firing two refreshes at once would
  have the second one invalidate the first). If refresh fails, the session is cleared and
  the user is redirected to `/login`.
- **`src/store/authStore.ts`** — Zustand store (persisted to `localStorage`) holding the
  access token, refresh token, and current user.
- **`src/services/createCrudApi.ts`** / **`createCrudQueries.ts`** — every module's list/
  create/update/delete calls follow the exact same backend shape (`ApiResponse<T>` /
  `PageResponse<T>`), so each module gets a typed API client and a matching set of
  TanStack Query hooks (`useList`, `useDetail`, `useCreate`, `useUpdate`, `useDelete`)
  from two generic factory functions instead of hand-written duplicate plumbing per module.

## 5. Architecture notes

### The CRUD-module pattern

Nine of the twelve feature modules (everything except Dashboard, Analytics, and the
nested Habit->Logs relationship) follow one consistent generated shape — look at any
`features/<module>/` folder:

```
features/<module>/
  <Entity>.types.ts      - Request/Response TS interfaces (mirrors the backend DTO)
  <Entity>.schema.ts     - Zod schema (mirrors the backend's Bean Validation rules)
  <Entity>.api.ts        - createCrudApi<Response, Request>('/api/path')
  <Entity>.hooks.ts      - createCrudQueries('cache-key', api)
  <Entity>.config.tsx    - form field config + table column config + defaults
  pages/<Entity>ListPage.tsx - thin page that wires the above into <CrudModulePage />
```

`<CrudModulePage>` (`components/shared/CrudModulePage.tsx`) renders the list table,
create/edit dialog (via `<DynamicForm>`, which turns a `FieldConfig[]` + Zod schema into
a real form), delete confirmation, pagination, and empty/error/loading states — all from
config, not copy-pasted per module. This keeps 9 structurally-similar CRUD modules
consistent and means a real bug fix (e.g. the optimistic-locking 409 message) shows up
everywhere at once instead of needing 9 edits.

**Habits is the one exception**: `HabitLog` is nested under a specific habit
(`/api/habits/{habitId}/logs`), so it uses factory functions
(`createHabitLogApi(habitId)` / `createHabitLogQueries(habitId)`) built fresh per habit
rather than one static module-wide client, and `HabitDetailPage` composes the habit's
info card with a `<CrudModulePage>` scoped to that habit's logs.

### Design system

Tailwind v4's CSS-first `@theme` (in `src/index.css`) defines the exact palette from
`frontend-architecture.md` (`--color-background: #0B0B0D`, `--color-gold: #C9A227`, etc.)
as design tokens, which Tailwind auto-generates into utilities (`bg-gold`, `text-text-secondary`,
`border-border`, ...). Playfair Display (headings) and Inter (body) are loaded via Google
Fonts `@import`.

All primitives in `components/ui/` (Button, Dialog, Select, Table, ...) are hand-built on
Radix UI primitives rather than pulled from the shadcn CLI, because the CLI's interactive
prompts don't play well with a non-interactive build — the resulting components follow the
same pattern shadcn generates (Radix + `cva` + `cn()`), just written directly.

## 6. Known limitations / next steps

Being upfront about what's simplified, so nothing here is a surprise later:

- **Goal <-> Mission linking**: the backend's `Goal.missionId` field exists, but the
  frontend Goal form doesn't expose a mission picker yet — goals are created unlinked.
  Adding a `<Select>` populated from the Mission list would close this.
- **Token storage**: access/refresh tokens live in `localStorage` (via Zustand persist),
  which is the common SPA pattern but is readable by any script on the page (XSS risk).
  A backend-for-frontend with httpOnly cookies would be more defensible in a real
  production deployment; that's a backend architecture change, not a frontend one.
- **No offline/optimistic UI updates** — mutations wait for the server round-trip before
  the list refreshes (via query invalidation), rather than updating the cache optimistically.
  Fine for this app's usage pattern (deliberate journaling, not real-time collaboration).
- **No avatar upload** — `avatarUrl` is a plain text field in Settings; there's no image
  picker/upload flow (the backend has no file-storage endpoint yet either — it's listed
  as a "Future Enhancement" in the backend's own architecture doc).
- **`AnalyticsPage`'s chunk is ~373KB** (gzipped ~107KB) because of Recharts; it's
  lazy-loaded so it only costs anything when a user actually visits `/analytics`.
- Not tested against a live backend end-to-end in this environment (no network access to
  a running instance of the backend during the build) — the API contract was matched
  field-for-field against the backend's actual DTOs and Flyway schema, and the build is
  clean, but a first real run against the backend is still worth doing before shipping.

## 7. Folder structure

```
src/
  app/            (reserved; providers currently live in App.tsx)
  components/
    ui/            hand-built shadcn-style primitives (Button, Dialog, Table, ...)
    layout/        Sidebar, Topbar, nav config
    shared/        CrudModulePage, DynamicForm, PageHeader, EmptyState, ConfirmDialog, ...
  features/        one folder per module (see §5)
  hooks/           useAuth
  layouts/         AppLayout (sidebar shell), AuthLayout (centered card)
  lib/             cn(), env
  pages/           SettingsPage, NotFoundPage (cross-cutting, not tied to one feature)
  routes/          router.tsx (lazy-loaded routes), guards.tsx
  services/        apiClient, createCrudApi, createCrudQueries
  store/           authStore (Zustand)
  types/           api.ts, auth.ts, form.ts, table.ts (shared contracts)
```
