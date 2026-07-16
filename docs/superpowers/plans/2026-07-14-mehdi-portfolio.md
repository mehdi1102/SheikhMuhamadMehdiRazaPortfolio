# Mehdi Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive one-page portfolio for Sheikh Muhammad Mehdi Raza using only verified CV content while translating the reference site's editorial design language into a distinct cool-color identity.

**Architecture:** Keep the route as a React Server Component and store CV facts in a small JSON content model. Use semantic HTML and CSS-driven motion so the page ships almost no client JavaScript. The downloadable CV lives in `public/` and metadata is defined by the root layout.

**Tech Stack:** Next.js 16 App Router, React 19 Server Components, TypeScript, Tailwind CSS v4/global CSS, Node test runner.

## Global Constraints

- Preserve the user's existing `.gitignore` changes and the simplified `app/page.tsx` starting point.
- Do not invent project URLs, employers, metrics, or experience not present in the CV.
- Use a cobalt, lilac, ice-blue, and ink palette instead of the reference site's charcoal/orange palette.
- Respect keyboard focus, responsive layouts, and `prefers-reduced-motion`.
- Keep all main page content server-rendered and avoid adding third-party runtime dependencies.

---

### Task 1: CV content contract

**Files:**
- Create: `tests/portfolio-content.test.mjs`
- Create: `app/portfolio-data.json`
- Copy: `public/Sheikh_Mehdi_Raza_Internship_CV.pdf`

**Interfaces:**
- Produces: a JSON object with `profile`, `education`, `skills`, `projects`, and `leadership` fields consumed by `app/page.tsx`.

- [x] Write a Node test asserting the verified name, role, education, five projects, project technology lists, social URLs, and downloadable CV.
- [x] Run `node --test tests/portfolio-content.test.mjs` and confirm it fails because the content model is missing.
- [x] Add the CV-derived JSON and copy the source CV into `public/`.
- [x] Re-run the test and confirm it passes.

### Task 2: Editorial portfolio page

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: the content model from `app/portfolio-data.json`.
- Produces: semantic sections with IDs `work`, `about`, `skills`, and `contact`.

- [x] Extend the content test with assertions for landmark IDs, accessible navigation, CV download, email, and social links; confirm failure.
- [x] Implement the server-rendered header, hero, skill rail, projects, about/education, skills, leadership, contact, and footer.
- [x] Update fonts and static metadata in the root layout.
- [x] Re-run the content test and confirm it passes.

### Task 3: Distinct visual system and responsive polish

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: semantic class names emitted by `app/page.tsx`.
- Produces: responsive editorial layouts, signature orbital hero graphic, motion, and accessible interaction states.

- [x] Add a test assertion for reduced-motion and focus-visible support; confirm failure.
- [x] Implement palette tokens, typography, grids, responsive rules, CSS animations, focus states, and reduced-motion overrides.
- [x] Run the content test, linter, and production build.
- [x] Launch the app and visually verify desktop and mobile layouts in the browser.
