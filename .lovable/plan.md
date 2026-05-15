## Scope
Build the Learning Management System UI (frontend only) per the Google Doc spec. The doc contains 101 reference screenshots that define exact colors, padding, and layout. Faithful replication of those screenshots is the primary success criterion — no creative reinterpretation of color, spacing, or composition.

## Design system (extracted from screenshots)

**Colors** (light theme, no dark mode):
- Background: `#F9FAFB` (neutral-50)
- Card surface: `#FFFFFF` with subtle border `#E5E7EB`
- Primary (buttons, progress, active nav): violet/indigo `#6366F1` → `#4F46E5`
- Text primary: `#111827`; secondary/muted: `#6B7280`
- Accent badges: violet `#EDE9FE` / `#6D28D9`, green `#D1FAE5` / `#059669`, orange `#FFEDD5` / `#EA580C`, red `#FEE2E2` / `#DC2626`, blue `#DBEAFE` / `#2563EB`
- Demo-mode info banner: blue tint `#EFF6FF` border `#BFDBFE`

**Typography:** Inter / system sans, headings semibold-bold, page titles ~`text-2xl/3xl font-bold`.

**Spacing:** card padding `p-6`, card gap `gap-6`, page padding `p-6 md:p-8`, rounded `rounded-xl`, borders `border` not heavy shadows.

These tokens get defined once in `src/styles.css` (oklch) and consumed via Tailwind semantic utilities — no hex strings in components.

## Architecture

```
src/
  routes/
    __root.tsx                      shell-only (html/body)
    index.tsx                       redirect → /auth/login
    auth/
      login.tsx                     /auth/login
      sign-up.tsx                   /auth/sign-up
    _app.tsx                        layout: AppSidebar + Header + <Outlet/>
    _app/
      dashboard.tsx
      my-learning.tsx
      course-catalog.tsx
      learning-paths.tsx
      ai-skill-path.tsx
      calendar.tsx
      certificates.tsx
      my-team.tsx
      assignments.tsx
      sessions.tsx
      users.tsx
      departments.tsx
      courses.tsx
      compliance.tsx
      certifications.tsx
      integrations.tsx
      workforce-planning.tsx
      reports.tsx
      executive-view.tsx
      notifications.tsx
      settings.tsx
      audit-logs.tsx
  components/
    app-sidebar.tsx                 collapsible, 5 groups, lucide icons
    app-header.tsx                  trigger + dynamic title + search + help + bell
    stat-card.tsx                   reusable 4-up metric card
    section-card.tsx                titled card wrapper
    badge variants                  for Critical Gap / Featured / Overdue etc.
  data/                             static demo data per module
```

Auth is mocked (demo accounts auto-fill, signin redirects to `/dashboard`) — no backend, per "UI only" in the doc.

## Build phases

**Phase 1 — Foundation**
1. Define design tokens in `src/styles.css` (background, card, primary violet, muted, badge variants).
2. Build `AppSidebar` (5 groups, 21 items, collapsible to icon strip, active-route highlight) and `AppHeader` (sidebar trigger, dynamic module title from current route, search input, help icon, notifications bell with dropdown).
3. Build `_app.tsx` layout route wrapping the shell with `<Outlet/>`.

**Phase 2 — Auth (2 screens)**
- `/auth/login` and `/auth/sign-up` matching screenshots 000–005 exactly: centered logo, demo-mode banner, form card, demo-accounts list with role badges.

**Phase 3 — Spec'd modules (9 screens)**
Implemented to pixel-level fidelity with screenshots: Dashboard, My Learning, Certificates, Assignments, Sessions, Users, Departments, Courses, Executive View. Each gets reusable StatCard + SectionCard composed per the screenshot.

**Phase 4 — Nav-only modules (12 screens)**
Course Catalog, Learning Paths, AI Skill Path, Calendar, My Team, Compliance, Certifications, Integrations, Workforce Planning, Reports, Notifications, Settings, Audit Logs — built from screenshots in the doc (the doc contains 101 images covering most of these even if the prose only details 9). Where a screenshot exists I match it; where none exists I render a clean header + empty-state matching the established design system.

## Fidelity guardrails (per your instruction)
- Reference screenshots are ground truth. After each module is built I'll screenshot the preview and visually diff against the doc image — fix until they match.
- No improvising colors, no extra gradients, no unsolicited animations.
- Padding/radius/borders pulled from screenshots, not invented.

## Out of scope
- Real auth/backend (mock only).
- Dark mode.
- Mobile-specific redesigns beyond the responsive behavior visible in screenshots.

## Estimate
Phase 1+2 in this turn. Phases 3–4 in follow-up turns (23 screens is too much for one batch to maintain quality). I'll ship Phase 1+2 + Dashboard first so you can validate the design system before I scale it across the remaining modules.
