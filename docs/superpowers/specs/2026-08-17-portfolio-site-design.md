# Portfolio Site — Design Spec

Date: 2026-08-17
Status: Approved for implementation

## Purpose

Build a personal portfolio website for Ngoc Dang, modeled on the structure
and minimalist visual style of [matthewyu.dev](https://matthewyu.dev/)
(source repo: [matthewyuart/personalportfolio](https://github.com/matthewyuart/personalportfolio)).
Content (name, tagline, real projects, social links) is placeholder for now
and will be swapped in after the scaffold is built.

## Reference site summary

matthewyu.dev is a Next.js + TypeScript site with:
- Header/nav with a skip-to-content link
- Full-viewport hero: name + role tagline (e.g. "DESIGNER / ENGINEER / ARTIST")
- Project gallery: image-driven cards linking to case studies
- Footer with copyright and social links (email, X, LinkedIn, Instagram)
- Minimalist, monochrome/neutral visual style; grid-based layout

This project reproduces that structure (Header, Hero, Projects, Footer) —
no additional sections (no About, no Contact form, no separate Resume page)
per explicit scope decision.

## Location & stack

- **Location:** `Marketing/portfolio-site/` — a standalone project, separate
  from the marketing-content workspace files at the repo root.
- **Framework:** Next.js 15 (App Router), TypeScript.
- **Styling:** Tailwind CSS — chosen over hand-written CSS/CSS Modules to
  reproduce the minimalist look quickly while staying close to the
  reference stack (Next.js + TS).
- **Content:** `data/projects.ts` — a plain TypeScript array of project
  objects (title, description, image path, external link, tags). No CMS
  or markdown content pipeline; this is a static, hand-edited list
  appropriate for a single-owner portfolio with no real content yet.
- **Images:** Local placeholder assets (flat-color/gradient SVGs) under
  `public/images/`, sized for `next/image`. No external image hosts.

## Components

- `components/Header.tsx` — fixed top nav, name/logo left, anchor link(s)
  to the projects section, visually-hidden skip-to-content link.
- `components/Hero.tsx` — full-viewport section: name (large type) +
  role tagline in the "ROLE / ROLE / ROLE" pattern, neutral background
  (placeholder gradient, not a photo).
- `components/ProjectGrid.tsx` + `components/ProjectCard.tsx` — responsive
  grid (2 columns desktop, 1 column mobile) of image-thumbnail cards with
  project title; hover state (subtle scale/opacity transition); card
  click navigates to the project's link (`#` placeholder until real links
  exist).
- `components/Footer.tsx` — copyright line + social links (email,
  LinkedIn, GitHub), placeholder `#` hrefs.

## Visual design

- Neutral/monochrome palette (black/white/gray), no accent color.
- `next/font` with Inter (or comparable modern sans) for typography.
- Generous whitespace, large type in the hero, minimal chrome.
- Fixed light theme — no system dark-mode switching, to keep the first
  pass simple. (Explicit scope decision, not an oversight.)

## Accessibility

- Skip-to-content link, semantic landmarks (`header`, `main`, `footer`,
  `nav`).
- Full `alt` text on all images (even placeholders).
- Visible focus states on all interactive elements (links, cards).
- Color contrast meets WCAG AA against the neutral palette.

## Data flow

`data/projects.ts` is imported directly into `ProjectGrid` and rendered at
build time (static generation) — no client-side fetching, no API routes.

## Testing / verification

- `npm run build` — TypeScript type-check and production build must pass
  cleanly.
- `npm run dev` — manual visual check in the browser at desktop and
  mobile viewport widths.
- No automated test suite for this initial scaffold (no business logic to
  unit-test yet; verification is build success + visual review).

## Explicit non-goals (this pass)

- No About, Contact form, or separate Resume page.
- No CMS or markdown-driven content.
- No dark-mode toggle or system-theme detection.
- No real project content, images, or social links — all placeholders,
  swapped in by the user after the scaffold lands.
