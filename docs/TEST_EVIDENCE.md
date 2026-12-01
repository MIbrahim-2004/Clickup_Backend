# ClickUp Replica — Test & Verification Evidence

## 1. Environment & Baseline Notes
- `.env.local`: Absent (preserved untouched). `.env` left untouched (never printed).
- `certs/supabase-pooler-ca.pem` verified against the official Supabase Root 2021 CA SHA-256 fingerprint `80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA`.

## 2. Final Verification Results (Hierarchy & Task Lifecycle Phase — 2026-12-01)

| Check | Command | Exit Code | Result |
|---|---|---|---|
| Migration Check | `npm run db:migrate:check` | `0` | Verified `0001` through `0008_hierarchy_and_task_lifecycle.sql` |
| Live Supabase Verify | `npm run db:verify` | `0` | All 15 live Supabase Auth, `0008` CRUD, outsider RLS, and intra-workspace privacy checks passed |
| TypeScript | `npm run typecheck` | `0` | Passed (`tsc --noEmit`) |
| Unit Tests | `npm test -- --runInBand` | `0` | `20 passed, 20 total` suites; `51 passed, 51 total` tests (`28.264 s`) |
| Production Build | `npm run build` (`scripts/build.js`) | `0` | Two-phase compile + static generate passed (`22` route entries, `92.8 kB` middleware) |
| Browser E2E (Prod `:3000`) | `$env:E2E_BASE_URL='http://localhost:3000'; npm run test:e2e` | `0` | All browser E2E, hierarchy CRUD, nested subtasks/checklists, bulk archive/restore, and 5-viewport layout checks passed |

## 3. Detailed `npm run db:verify` Output
- `PASS live email/password signup, sign-in, email confirmation state, and session refresh`
- `PASS idempotent bootstrap (profile/workspace/membership/space/list counts 1/1/1/1/1)`
- `PASS partially initialized account recovery and Google metadata bootstrap`
- `PASS owner profile update allowed by RLS`
- `PASS core CRUD: owner task/subtask create, read, and update`
- `PASS data persisted in hosted Postgres`
- `PASS cross-user and anonymous RLS allow/deny behavior`
- `PASS 0008 hierarchy & task lifecycle CRUD (folders, subfolders, custom IDs, checklists, TIML, archive/restore)`
- `PASS cross-user RLS isolation across all 0008 hierarchy & lifecycle tables` (`folders`, `custom_statuses`, `tags`, `task_tags`, `task_watchers`, `checklists`, `checklist_items`, `checklist_templates`, `favorites`, `recents`, `sidebar_sections`, `sidebar_section_items`, `task_lists`)
- `PASS member management restricted to ADMIN; last-ADMIN guard retained`
- `PASS intra-workspace private task & personal sidebar item isolation`
- `PASS core CRUD: delete and persistence`
- `PASS Google OAuth authorization redirects to Google (browser completion not automated)`
- `PASS logout endpoint`
- `PASS self-service account deletion removes only the caller and their sole-member workspace`

## 4. Detailed 5-Viewport Browser E2E Output (`tests/e2e/browser.cjs`)
Tested against production build on `http://localhost:3000` across `1920x1080`, `1440x900`, `1280x800`, `768x1024`, and `390x844`:
- `PASS login/signup visible at 1920x1080, 1440x900, 1280x800, 768x1024, and 390x844`
- `PASS /, /auth/error, /auth/callback, and /auth/confirm public behavior`
- `PASS signup validation and Supabase signup response`
- `PASS browser login and bootstrap redirect`
- `PASS session persisted after reload`
- `PASS home rendered with live profile`
- `all unbuilt hub routes show honest Not Yet Implemented pages` (`/dashboards`, `/docs`, `/goals`, `/inbox`, `/pulse`, `/timesheets`, `/whiteboards`)
- `PASS App Shell controls (Workspace Switcher, Search, Quick Create, Profile/Theme) verified`
- `PASS list route rendered with bootstrap space/list IDs`
- `PASS browser UI created a task with real workspace/list IDs`
- `PASS browser UI updated task status through Supabase RLS`
- `PASS task detail custom ID, nested subtask, checklist, and reload persistence` (`CU-N`, `E2E Subtask 1`, `E2E Checklist`)
- `PASS sidebar folder creation persisted across reload` (`E2E Folder`)
- `PASS bulk archive and Archive & Trash restore persisted in UI`
- `PASS profile and user-management screens rendered`
- `PASS zero horizontal overflow across all 5 viewports on authenticated shell routes` (`/[id]/home`, `/[id]/l/[listId]`, `/t/[taskId]`, `/[id]/setting/profile`, `/[id]/setting/users`, `/[id]/inbox`)
- `PASS logout returned to login`
- `PASS signed-out protected route redirected to login`

## 5. Captured Screenshot Artifacts
Auth viewports (`test-results/e2e/`):
- `test-results/e2e/login-1920x1080.png`, `test-results/e2e/signup-1920x1080.png`
- `test-results/e2e/login-1440x900.png`, `test-results/e2e/signup-1440x900.png`
- `test-results/e2e/login-1280x800.png`, `test-results/e2e/signup-1280x800.png`
- `test-results/e2e/login-768x1024.png`, `test-results/e2e/signup-768x1024.png`
- `test-results/e2e/login-390x844.png`, `test-results/e2e/signup-390x844.png`

Authenticated ClickUp App Shell viewports (`test-results/e2e/`):
- `test-results/e2e/shell-home-1920x1080.png`, `test-results/e2e/shell-list-1920x1080.png`
- `test-results/e2e/shell-home-1440x900.png`, `test-results/e2e/shell-list-1440x900.png`
- `test-results/e2e/shell-home-1280x800.png`, `test-results/e2e/shell-list-1280x800.png`
- `test-results/e2e/shell-home-768x1024.png`, `test-results/e2e/shell-list-768x1024.png`
- `test-results/e2e/shell-home-390x844.png`, `test-results/e2e/shell-list-390x844.png`
