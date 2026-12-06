# Product Requirements & Technical Specification (PRD)
**Project:** Ezhil Suvinarasu — Personal Portfolio  
**Repository:** `https://github.com/ezhil006/personalportfolio.git` (Branch: `main`)  
**Production URL:** `https://personalportfolio-tau-three.vercel.app`  
**Stack:** Next.js `16.2.11` (App Router, Turbopack) · React `19.2.4` · TypeScript `^5` · Tailwind CSS `^4` · Framer Motion `^12.42.2` · Lenis `^1.3.25` · Three.js (`@react-three/fiber`, `@react-three/drei`) · Zod `^4.4.3`

---

## 1. Agent Operating Protocol (PRD ↔ `progress.txt`)

Autonomous coding agents MUST follow this workflow on every iteration:

1. **Read `progress.txt`** to determine the current repository state and completed task IDs.
2. **Select the next task** from Section 4 by finding the highest-priority task (`P0` > `P1` > `P2`) whose status in `progress.txt` is `TODO` (or `IN_PROGRESS` / `BLOCKED` if unblocked) and whose `Depends On` tasks are all marked `DONE`.
3. **Implement only that single discrete task** cleanly, preserving existing code, comments, and design system conventions.
4. **Verify before marking `DONE`:**
   - Run `npx tsc --noEmit` (must exit `0`).
   - Run `npx eslint <changed-files>` (must have `0` errors; once `TASK-012` is complete, `npm run lint` repo-wide must exit `0`).
   - Run `npm run build` (must exit `0` and generate static/dynamic routes cleanly).
   - Verify any task-specific acceptance criteria listed below.
5. **Update `progress.txt`:**
   - Change the task's line in the **Task Status Index** from `TODO` to `DONE` (or `BLOCKED` with reason).
   - Append a dated entry to the **Execution Log** noting files changed, checks run, and commit SHA (if committed).
6. **Commit & push** only when authorized or part of the user's requested loop.

---

## 2. System Overview & Architecture

### 2.1 Core Routes (`src/app/`)
| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Primary single-page portfolio (`Hero` → `About` → `Skills` → `ProjectsGallery` → `Timeline` → `Contact` → `Footer`) |
| `/lookbook` | `src/app/lookbook/page.tsx` | Editorial lookbook showcase (`LiceriaLookbookApp`) |
| Route fallback | `src/app/loading.tsx` | App Router Suspense loading page (`LoadingScreen` + `PyramidLoader`) |
| 404 page | `src/app/not-found.tsx` | Custom dark editorial 404 fallback |

### 2.2 Key Static Assets & Config
- `public/Ezhil_Suvinarasu_Resume.pdf` — Downloadable resume served at `/Ezhil_Suvinarasu_Resume.pdf` (`79,815` bytes).
- `public/textures/` — Studio portrait (`portrait.jpg`) and depth textures.
- `next.config.ts` — `transpilePackages` for Three.js, `images.remotePatterns`, and HTTP security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`).
- `DESIGN.md` — Design system tokens (`Obsidian & Electric` + dark crimson editorial accents `#0E0D0C`, `#221B1B`, `#A90E02`, `#FF2D2D`, `#FFFBD4`).

---

## 3. Task Index

| Task ID | Priority | Phase | Title | Depends On |
| --- | --- | --- | --- | --- |
| `TASK-001` | P0 | Phase 1 | Core App Shell, Navigation & Design System | — |
| `TASK-002` | P0 | Phase 1 | Hero Section & Interactive Studio Portrait Card | `TASK-001` |
| `TASK-003` | P0 | Phase 1 | Resume PDF Asset & Direct Download CTA | `TASK-002` |
| `TASK-004` | P1 | Phase 1 | Terminology Standardization ("Software Development") | `TASK-001` |
| `TASK-005` | P0 | Phase 1 | GitHub → Vercel Deployment Config & Documentation | `TASK-001` |
| `TASK-006` | P1 | Phase 1 | 3D Pyramid Loader Integration (`Hero` & `loading.tsx`) | `TASK-002` |
| `TASK-007` | P1 | Phase 1 | Lenis Smooth Page & Anchor Scrolling | `TASK-001` |
| `TASK-008` | P1 | Phase 1 | Slow Pop-Up Scroll Text Animations Across All Sections | `TASK-007` |
| `TASK-009` | P1 | Phase 1 | Skip & NOU Reverse UNO Card UI in Skills Section | `TASK-004` |
| `TASK-010` | P0 | Phase 2 | Sync Portfolio Data, Social Links & Real Project URLs | `TASK-003`, `TASK-004` |
| `TASK-011` | P0 | Phase 2 | Working Contact Form API Route & Client States | `TASK-005` |
| `TASK-012` | P1 | Phase 2 | Resolve All Remaining ESLint Errors & Redundant Code | `TASK-009` |
| `TASK-013` | P1 | Phase 2 | SEO Metadata Completeness, `sitemap.ts`, `robots.ts` & Image Optimization | `TASK-010` |
| `TASK-014` | P1 | Phase 2 | Accessibility, `prefers-reduced-motion` & Mobile Polish | `TASK-006`, `TASK-008`, `TASK-009` |
| `TASK-015` | P2 | Phase 2 | Automated Smoke & E2E Verification Suite | `TASK-011`, `TASK-012` |
| `TASK-016` | P0 | Phase 2 | Final Vercel Production Push & Live Verification | `TASK-010`–`TASK-015` |

---

## 4. Discrete Task Specifications

### Phase 1 — Completed Baseline

#### `TASK-001`: Core App Shell, Navigation & Design System
- **Priority:** `P0` | **Depends On:** None
- **Target Files:** `src/app/layout.tsx`, `src/app/globals.css`, `src/components/layout/ClientProviders.tsx`, `src/components/layout/Navbar.tsx`, `src/components/sections/Footer.tsx`, `src/data/navigation.ts`
- **Specification:** Configure Next.js App Router layout, global Tailwind v4 `@theme` tokens, glassmorphic floating navbar with active section highlighting, spotlight cursor, grain overlay, and footer.
- **Acceptance Criteria:** Root layout renders dark editorial shell without hydration errors; navbar links scroll to `#home`, `#about`, `#expertise`, `#projects`, `#experience`, `#contact`.

#### `TASK-002`: Hero Section & Interactive Studio Portrait Card
- **Priority:** `P0` | **Depends On:** `TASK-001`
- **Target Files:** `src/components/sections/Hero.tsx`, `public/textures/portrait.jpg`
- **Specification:** Asymmetric Hero grid featuring availability status pill, layered editorial headline, bio paragraph, action buttons, social links, and mouse-tracking 3D tilt portrait card (`±6°`).
- **Acceptance Criteria:** Portrait loads cleanly via `next/image` (`priority`); tilt responds to mouse movement and resets on leave.

#### `TASK-003`: Resume PDF Asset & Direct Download CTA
- **Priority:** `P0` | **Depends On:** `TASK-002`
- **Target Files:** `public/Ezhil_Suvinarasu_Resume.pdf`, `src/components/sections/Hero.tsx`
- **Specification:** Serve resume PDF from `public/` and wire the primary `Download Resume (PDF)` button in `Hero.tsx` with `href="/Ezhil_Suvinarasu_Resume.pdf"` and `download="Ezhil_Suvinarasu_Resume.pdf"`.
- **Acceptance Criteria:** Clicking the CTA triggers direct PDF download; HTTP `HEAD` on `/Ezhil_Suvinarasu_Resume.pdf` returns `200 OK` (`Content-Type: application/pdf`).

#### `TASK-004`: Terminology Standardization ("Software Development")
- **Priority:** `P1` | **Depends On:** `TASK-001`
- **Target Files:** `src/app/layout.tsx`, `src/components/sections/Hero.tsx`, `src/components/sections/About.tsx`, `src/components/sections/Skills.tsx`, `src/components/sections/Projects.tsx`, `src/components/sections/ProjectsGallery.tsx`, `src/components/ui/MagicBento.tsx`, `src/components/sections/Timeline.tsx`, `src/data/portfolio.ts`
- **Specification:** Replace all user-facing `Full Stack` / `full-stack` terminology and category filters with `Software Development` / `Software Developer`.
- **Acceptance Criteria:** Regex search for `full[- ]?stack` across `src/` returns `0` matches; category filtering still works across all projects and skill domains.

#### `TASK-005`: GitHub → Vercel Deployment Config & Documentation
- **Priority:** `P0` | **Depends On:** `TASK-001`
- **Target Files:** `.gitignore`, `.vercelignore`, `.env.example`, `DEPLOYMENT.md`, `next.config.ts`
- **Specification:** Preserve `.vercel/project.json` linkage (`personalportfolio`) and `origin` remote (`ezhil006/personalportfolio`), keep `.env*` ignored while allowing `.env.example`, add `.vercelignore`, and document GitHub → Vercel auto-deploy workflow in `DEPLOYMENT.md`.
- **Acceptance Criteria:** `git check-ignore` ignores `.env*` and `.vercel` while allowing `.env.example`; `npm run build` passes cleanly.

#### `TASK-006`: 3D Pyramid Loader Integration (`Hero` & `loading.tsx`)
- **Priority:** `P1` | **Depends On:** `TASK-002`
- **Target Files:** `src/components/ui/PyramidLoader.tsx`, `src/components/ui/PyramidLoader.module.css`, `src/components/sections/LoadingScreen.tsx`, `src/app/loading.tsx`, `src/components/sections/Hero.tsx`, `src/app/page.tsx`
- **Specification:** Adapt Uiverse.io 3D Pyramid Loader (`simjohnb/slippery-rabbit-24`, MIT credit preserved) into scoped CSS Modules (`56.25vw × 56.25vh` container, `52.5vmin` faces, `45vmin` shadow), dynamically load it via `next/dynamic` at the top of `Hero`, remove the blocking progress bar from `page.tsx`/`LoadingScreen.tsx`, and keep `src/app/loading.tsx` for Next.js route suspense.
- **Acceptance Criteria:** `/` opens directly on `Hero` with the 3D pyramid visible at the top; `LoadingScreen` contains no progress bar; CSS classes do not collide with Tailwind utilities.

#### `TASK-007`: Lenis Smooth Page & Anchor Scrolling
- **Priority:** `P1` | **Depends On:** `TASK-001`
- **Target Files:** `src/components/layout/SmoothScroll.tsx`, `src/components/layout/Navbar.tsx`
- **Specification:** Tune `ReactLenis` (`lerp: 0.065`, `duration: 1.45`, exponential ease-out, `anchors: { duration: 1.4 }`) and connect `Navbar.tsx` `scrollToSection` via `useLenis()`.
- **Acceptance Criteria:** Mouse wheel, trackpad, `#anchor` links, and navbar buttons scroll smoothly with Lenis inertia.

#### `TASK-008`: Slow Pop-Up Scroll Text Animations Across All Sections
- **Priority:** `P1` | **Depends On:** `TASK-007`
- **Target Files:** `src/lib/animations.ts`, `src/components/ui/SectionHeader.tsx`, `src/components/sections/Hero.tsx`, `src/components/sections/About.tsx`, `src/components/sections/Skills.tsx`, `src/components/sections/ProjectsGallery.tsx`, `src/components/sections/Timeline.tsx`, `src/components/sections/Contact.tsx`, `src/components/sections/Footer.tsx`
- **Specification:** Standardize slow pop-up text reveal (`opacity: 0 → 1`, `y: 28 → 0`, `scale: 0.94 → 1`, `duration: 1.15`, `ease: [0.16, 1, 0.3, 1]`) with `staggerContainer` across all section headers, subtitles, and copy.
- **Acceptance Criteria:** Every section heading and body block animates into view once (`viewport.once: true`) with smooth pop-up scale and slide.

#### `TASK-009`: Skip & NOU Reverse UNO Card UI in Skills Section
- **Priority:** `P1` | **Depends On:** `TASK-004`
- **Target Files:** `src/components/ui/UnoSkillCard.tsx`, `src/components/ui/UnoSkillCard.module.css`, `src/components/sections/Skills.tsx`
- **Specification:** Adapt Uiverse.io Skip UNO Card (`imtausef/terrible-treefrog-73`) and NOU Reverse Card (`SelfMadeSystem/tough-stingray-70`) with MIT credit headers and scoped CSS Modules (`210px × 332px`, `rotateY(180deg)` hover + click/keyboard flip). Alternate Red Reverse and Blue Skip cards across the 4 skill domains while keeping all existing `SKILL_DOMAINS`, `domainMeta`, proficiency meters, and `System Spec` drawers intact.
- **Acceptance Criteria:** All 4 domains display their UNO card alongside intact proficiency bars and expandable specs; hovering or pressing `Enter`/`Space`/tapping flips each UNO card `180°`.

---

### Phase 2 — Actionable Remaining Tasks

#### `TASK-010`: Sync Portfolio Personal Data, Social Links & Real Project URLs
- **Priority:** `P0` | **Depends On:** `TASK-003`, `TASK-004`
- **Target Files:** `src/data/portfolio.ts`, `src/components/sections/ProjectsGallery.tsx`, `src/components/sections/Footer.tsx`, `src/components/sections/Timeline.tsx`
- **Specification:**
  - Fix LinkedIn URL mismatch across `portfolio.ts` and `Footer.tsx` (`https://linkedin.com/in/ezhilsuvinarasu` → `https://www.linkedin.com/in/ezhil-suvin-arasu-a-0846b6383` to match the resume PDF).
  - Update GitHub links in `ProjectsGallery.tsx` (`https://github.com/ezhilsuvinarasu` → `https://github.com/ezhil006` and specific repo links where available) and replace `"#"` placeholder URLs in `src/data/portfolio.ts`.
  - Align `experience`, `education`, and `ProjectsGallery` entries with verified resume milestones (`ElusiyumTech Pvt. Ltd.` Full Stack Web Development Intern, `Eco-pulse`, `VALID8 AI | Thulir Tech`, `ASHTRA 2K26`, `B.Tech IT 2025–2029` / `CGPA 8.4/10` — confirming any ambiguous dates/metrics with the user before inventing details).
- **Acceptance Criteria:** Zero `#` placeholder project links or broken social URLs; LinkedIn and GitHub URLs match `public/Ezhil_Suvinarasu_Resume.pdf` consistently across `Hero`, `Contact`, `Footer`, and `ProjectsGallery`.

#### `TASK-011`: Working Contact Form API Route & Client States
- **Priority:** `P0` | **Depends On:** `TASK-005`
- **Target Files:** `src/app/api/contact/route.ts` (new), `src/components/sections/Contact.tsx`, `.env.example`, `DEPLOYMENT.md`
- **Specification:**
  - Create `POST /api/contact` using `zod` validation (`name`, `email`, `subject`, `message`), a hidden honeypot field for basic bot mitigation, and server-side email forwarding (e.g., Resend REST API using `process.env.RESEND_API_KEY` and `process.env.CONTACT_TO_EMAIL` — keeping all secrets strictly server-side).
  - Return structured `200` / `400` / `500` JSON responses without leaking internal stack traces or secrets.
  - Convert `Contact.tsx` `AnimatedInput` components to controlled inputs bound to React state, add inline validation errors, submitting spinner state, and accessible success/error confirmation banners.
  - Update `.env.example` and `DEPLOYMENT.md` with the required Vercel environment variables (never hardcoding real keys).
- **Acceptance Criteria:** Invalid payloads return `400` with field errors; valid submissions trigger `POST /api/contact` with loading and confirmation UI; `npx tsc --noEmit` and `npm run build` pass.

#### `TASK-012`: Resolve All Remaining ESLint Errors & Redundant Code
- **Priority:** `P1` | **Depends On:** `TASK-009`
- **Target Files:** `src/components/editorial/LiceriaLookbookApp.tsx`, `src/components/three/DepthMappedPortraitCard.tsx`, `src/components/three/Interactive3DCard.tsx`, `src/components/ui/GradientText.tsx`, `src/components/ui/ScrollExpand.tsx`, `src/hooks/index.ts`, `src/components/sections/Footer.tsx`, `src/components/sections/ProjectsGallery.tsx`, `src/components/sections/Timeline.tsx`, `src/components/sections/Skills.tsx`
- **Specification:**
  - Fix all 19 pre-existing ESLint errors:
    - Replace `<a href="/">` with `<Link href="/">` in `LiceriaLookbookApp.tsx` (lines 45, 274).
    - Move Three.js texture mutations inside `useEffect` / memo construction instead of mutating hook return values directly during render in `DepthMappedPortraitCard.tsx` and `Interactive3DCard.tsx`.
    - Move `motion.create(Component)` out of render in `GradientText.tsx`.
    - Move `propsRef.current = ...` into `useEffect` in `ScrollExpand.tsx`.
    - Refactor synchronous `setState` inside `useEffect` in `src/hooks/index.ts` (`useMediaQuery`, `useLocalStorage`, GPU capability check).
  - Remove unused imports (`personalInfo` in `Footer.tsx`, `ArrowRight` in `ProjectsGallery.tsx`, `experience`/`education`/`certificates` in `Timeline.tsx`) and remove the duplicate `new Lenis()` instance in `Skills.tsx` (already managed globally by `SmoothScroll.tsx`).
- **Acceptance Criteria:** `npm run lint` exits `0` with `0` errors across the entire repository; `npm run build` exits `0`.

#### `TASK-013`: SEO Metadata Completeness, `sitemap.ts`, `robots.ts` & Image Optimization
- **Priority:** `P1` | **Depends On:** `TASK-010`
- **Target Files:** `src/app/layout.tsx`, `src/app/sitemap.ts` (new), `src/app/robots.ts` (new), `src/components/sections/ProjectsGallery.tsx`, `src/components/editorial/LiceriaLookbookApp.tsx`
- **Specification:**
  - Add `metadataBase: new URL("https://personalportfolio-tau-three.vercel.app")` and OpenGraph/Twitter image metadata in `src/app/layout.tsx`.
  - Add `src/app/sitemap.ts` (listing `/` and `/lookbook`) and `src/app/robots.ts` (allowing crawling and referencing `/sitemap.xml`).
  - Replace raw `<img>` tags in `ProjectsGallery.tsx` and `LiceriaLookbookApp.tsx` with `next/image` (configuring `sizes` and `remotePatterns` in `next.config.ts` if needed) to eliminate `@next/next/no-img-element` warnings.
- **Acceptance Criteria:** `/sitemap.xml` and `/robots.txt` build as valid routes; zero `@next/next/no-img-element` warnings remain; `npm run build` passes.

#### `TASK-014`: Accessibility, `prefers-reduced-motion` & Mobile Viewport Polish
- **Priority:** `P1` | **Depends On:** `TASK-006`, `TASK-008`, `TASK-009`
- **Target Files:** `src/components/layout/ClientProviders.tsx`, `src/components/ui/PyramidLoader.module.css`, `src/components/ui/UnoSkillCard.module.css`, `src/components/sections/Hero.tsx`, `src/components/sections/Skills.tsx`
- **Specification:**
  - Wrap `ClientProviders.tsx` children in Framer Motion `<MotionConfig reducedMotion="user">`.
  - Add `@media (prefers-reduced-motion: reduce)` rules in `PyramidLoader.module.css` and `UnoSkillCard.module.css` to pause/reduce continuous or 3D flip motion when requested by OS settings.
  - Verify responsive layout at `375px` mobile and `768px` tablet widths (ensure the Hero `PyramidLoader`, `UnoSkillCard` stack, and navbar menu do not overflow horizontally, and ensure `:focus-visible` outlines are clear on interactive cards and buttons).
- **Acceptance Criteria:** Zero horizontal overflow at `375px` width; `prefers-reduced-motion: reduce` disables continuous spin; keyboard navigation reaches all buttons, links, modals, and UNO cards.

#### `TASK-015`: Automated Smoke & E2E Verification Suite
- **Priority:** `P2` | **Depends On:** `TASK-011`, `TASK-012`
- **Target Files:** `package.json`, `tests/` (new)
- **Specification:**
  - Add a lightweight Playwright (or Vitest + Next.js route test) smoke suite covering:
    - `/` and `/lookbook` render with `200 OK` and zero uncaught console/page errors.
    - `Download Resume (PDF)` button points to `/Ezhil_Suvinarasu_Resume.pdf` and returns `200 OK` (`application/pdf`).
    - Skills domain tabs filter cards and `UnoSkillCard` toggles `aria-pressed` on click/keyboard flip.
    - `ProjectsGallery` category filter and detail modal open + close on `Escape`.
    - `POST /api/contact` rejects invalid payloads (`400`) and handles valid submissions cleanly.
- **Acceptance Criteria:** Automated test command runs against production build (`npm run build && ...`) and exits `0` with all assertions passing.

#### `TASK-016`: Final Vercel Production Push & Live Verification
- **Priority:** `P0` | **Depends On:** `TASK-010`, `TASK-011`, `TASK-012`, `TASK-013`, `TASK-014`, `TASK-015`
- **Target Files:** `.env.example`, `DEPLOYMENT.md`, remote `origin/main` & Vercel project `personalportfolio`
- **Specification:**
  - Ensure all completed changes are committed and pushed to `origin/main` (with user authorization).
  - Verify Vercel auto-deployment completes (`● Ready`, `target: production`, `source: git`) via `vercel ls` / `vercel inspect`.
  - Verify live production endpoints (`https://personalportfolio-tau-three.vercel.app/`, `/lookbook`, `/Ezhil_Suvinarasu_Resume.pdf`, `/sitemap.xml`, `/robots.txt`) return `200 OK`.
- **Acceptance Criteria:** Latest `main` SHA matches the active promoted Vercel production deployment and all smoke checks pass on the live URL.
