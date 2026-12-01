# ClickUp Replica — Feature Matrix (52 Categories / Free & Paid)

Status key:
- **Implemented**: Backed by live Supabase Auth/Postgres/RLS and verified in UI/tests.
- **Partial**: Core shell or subset implemented; remaining sub-features documented honestly.
- **Not Yet Implemented**: Routed to an honest "Not Yet Implemented" hub/status page (no fake mockups).

| # | Category | Tier | Current Status | Notes / Backing Route or Table |
|---|---|---|---|---|
| 1 | Email/Password Authentication | Free Forever | Implemented | `/login`, `/signup`, Supabase Auth |
| 2 | Google OAuth & Email Confirmation | Free Forever | Implemented | `/auth/callback`, `/auth/confirm`, `/auth/error` |
| 3 | Session Refresh & Route Middleware | Free Forever | Implemented | `middleware.ts`, `@supabase/ssr` |
| 4 | Idempotent User Bootstrap | Free Forever | Implemented | `public.bootstrap_current_user()` |
| 5 | Workspaces & Multi-Workspace Switching | Free Forever | Implemented | `public.workspaces`, Workspace Switcher |
| 6 | Workspace Roles (Admin / Member / Guest) | Free Forever / Business | Implemented | `public.workspace_members`, RLS helpers |
| 7 | Member Invitations & Onboarding | Free Forever | Implemented | `public.invitations`, `accept_workspace_invitation` |
| 8 | User Profile & Account Settings | Free Forever | Implemented | `/[id]/setting/profile`, `public.profiles` |
| 9 | Self-Service Account Deletion | Free Forever | Implemented | `public.delete_current_user()` |
| 10 | Workspace People Management | Free Forever | Implemented | `/[id]/setting/users`, `list_workspace_profiles` |
| 11 | Spaces Hierarchy & Customization | Free Forever | Implemented | `public.spaces`, Sidebar Spaces tree (create, rename, duplicate, reorder, archive/restore) |
| 12 | Space Privacy Controls | Business / Enterprise | Partial | `spaces.is_private` / `folders.is_private` / `lists.is_private` + `tasks.is_private` creator/assignee RLS |
| 13 | Folders Hierarchy | Free Forever | Implemented | `public.folders` (`parent_folder_id` subfolders, colors, inline CRUD, duplicate, drag/reorder, archive/restore) |
| 14 | Lists Hierarchy | Free Forever | Implemented | `public.lists` (`folder_id` + folderless Lists, owner/priority/info metadata, `task_lists` TIML, reorder, archive/restore) |
| 15 | Tasks CRUD & Persistence | Free Forever | Implemented | `public.tasks`, `custom_id` (`CU-N`), tags (`tags`/`task_tags`, `TagManagerModal`), watchers (`task_watchers`), duplicate/move/copy/merge, `is_private`, recurrence, `BulkActionToolbar`, Archive & Trash |
| 16 | Subtasks CRUD & Persistence | Free Forever | Implemented | `public.subtasks` (`parent_subtask_id` nested subtasks tree, per-subtask estimates, `TaskLifecyclePanels`) |
| 17 | Task Statuses (To do / In Progress / Completed) | Free Forever | Implemented | `tasks.status` + `public.custom_statuses` & status groups (`open`/`active`/`done`/`closed`), `StatusManagerModal`, `EditStatus`, `StatusBadge` |
| 18 | Task Priorities (Urgent / High / Normal / Low) | Free Forever | Implemented | `tasks.priority`, `PriorityIcon`, `BulkActionToolbar` |
| 19 | Task Assignees (Multi-Assignee) | Free Forever | Implemented | `public.task_assignees`, `EditAssignee`, `BulkActionToolbar` |
| 20 | Task Due Dates & Scheduling | Free Forever | Implemented | `tasks.start_date`, `tasks.due_date`, `duration_minutes`, relative date helpers (`Today`/`Tomorrow`/`+3d`/`+1w`) |
| 21 | Time Estimates | Unlimited | Implemented | `tasks.time_estimate_minutes` / `subtasks.time_estimate_minutes` + live nested subtask rollup (`computeTimeEstimateRollup`) |
| 22 | Task Ordering / Positioning | Free Forever | Implemented | `position` reordering on spaces/folders/lists/tasks, `favorites`, `recents`, and `sidebar_sections` |
| 23 | Home Hub (My Work & Assigned) | Free Forever | Implemented | `/[id]/home`, `HomeContentV2` |
| 24 | List View & Group Collapsing | Free Forever | Implemented | `/[id]/l/[projectId]`, `TasksList`, `TaskTable` |
| 25 | Board (Kanban) View | Free Forever | Not Yet Implemented | View bar tab routes to honest status state |
| 26 | Calendar View | Free Forever | Not Yet Implemented | View bar tab routes to honest status state |
| 27 | Gantt View | Unlimited | Not Yet Implemented | View bar tab routes to honest status state |
| 28 | Table View | Unlimited | Not Yet Implemented | View bar tab routes to honest status state |
| 29 | Timeline & Workload Views | Unlimited / Business | Not Yet Implemented | Tracked for future phase |
| 30 | Space Overview | Free Forever | Not Yet Implemented | `/[id]/o/[workspaceId]` -> Honest Not Yet Implemented page |
| 31 | Global Search & Command Trigger | Free Forever | Implemented | Topbar `SearchBar` (`Ctrl+K` / `Cmd+K`), live RLS-scoped search across spaces, lists, tasks |
| 32 | Quick-Create Modal (`+ New`) | Free Forever | Partial | `+ New` Task quick/full create (dates, estimate, duration, recurrence, privacy) persisted to Supabase; unbuilt hub tabs show honest status |
| 33 | AppRail & Collapsible/Resizable Sidebar | Free Forever | Implemented | `AppRail`, collapsible/resizable `SidebarContainer`, mobile drawer, `WorkspaceSwitcher` |
| 34 | Theme Mode & Accent Colors | Free Forever | Implemented | `ThemeProvider` Light/Dark, 8 accents, high-contrast toggle synced with Profile menu & Settings |
| 35 | Inbox & Notifications | Free Forever | Not Yet Implemented | `/[id]/inbox` -> Honest Not Yet Implemented page |
| 36 | Docs & Wikis | Free Forever | Not Yet Implemented | `/[id]/docs` -> Honest Not Yet Implemented page |
| 37 | Dashboards & Reporting Widgets | Free Forever / Unlimited | Not Yet Implemented | `/[id]/dashboards` -> Honest Not Yet Implemented page |
| 38 | Whiteboards | Free Forever / Unlimited | Not Yet Implemented | `/[id]/whiteboards` -> Honest Not Yet Implemented page |
| 39 | Pulse (Team Activity) | Unlimited | Not Yet Implemented | `/[id]/pulse` -> Honest Not Yet Implemented page |
| 40 | Goals & OKRs | Business | Not Yet Implemented | `/[id]/goals` -> Honest Not Yet Implemented page |
| 41 | Timesheets & Native Time Tracking | Business | Not Yet Implemented | `/[id]/timesheets` -> Honest Not Yet Implemented page |
| 42 | Chat & Direct Messages | Free Forever | Not Yet Implemented | Future realtime Supabase channels |
| 43 | Assigned Comments & Task Comments | Free Forever | Not Yet Implemented | Future `comments` table & RLS |
| 44 | Notepad | Free Forever | Not Yet Implemented | Requires DB persistence (no localStorage-only mock) |
| 45 | Reminders | Free Forever | Not Yet Implemented | Requires DB persistence |
| 46 | Clips (Screen/Audio Recording) | Free Forever | Not Yet Implemented | Future storage bucket integration |
| 47 | Forms | Unlimited | Not Yet Implemented | Tracked for future phase |
| 48 | Custom Fields | Unlimited | Not Yet Implemented | Tracked for future phase |
| 49 | Automations & Workflows | Free Forever / Business | Not Yet Implemented | Tracked for future phase |
| 50 | Checklists & Dependencies | Free Forever / Business | Partial | `checklists`, `checklist_items`, and `checklist_templates` Implemented with RLS; task Dependencies tracked for future phase |
| 51 | ClickUp Brain / AI Assistant | Paid Add-on | Not Yet Implemented | Tracked for future phase |
| 52 | Enterprise Audit Logs, SAML SSO & SCIM | Enterprise | Not Yet Implemented | Tracked for future phase |
