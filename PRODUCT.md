# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:
- **Recruiters and hiring engineers** evaluating Putu Ardi Sudarmika for a software engineer / full stack role (graduating 2026). They skim fast, want proof of real shipped work, stack, experience, and a CV.
- **Prospective freelance clients** (small business owners, like the Sariaji Logam client) deciding whether to hire ardee.dev to build their website. They want to see finished sites, trust, and an easy way to make contact.

## Product Purpose

Personal portfolio at ardee.dev. Success = a visitor quickly understands who Ardee is, sees credible work, and either opens/downloads the CV or sends a message.

## Positioning

A Bali-based software engineer who spans backend logic (Django, Laravel, Flask), frontend (React, Vue, Next.js), and data/ML (Python, predictive models, LLM chatbots), and who also designs and ships client websites under the ardee.dev freelance name.

## Operating Context

Visitors arrive from a CV, LinkedIn, GitHub, Instagram, or a direct link; many on mobile. Hosted on GitHub Pages / Vercel with custom domain ardee.dev (CNAME).

## Capabilities and Constraints

- Next.js 14 App Router, TypeScript, Tailwind. Existing routes: `/` home, `/work` (featured projects), `/archive` (all projects from CV), `/about`, `/contact`.
- Contact form sends via Resend (`actions/sendEmail.ts`, env `RESEND_API_KEY`); must keep working.
- Content lives in `data/data.ts`, `data/projects.ts`, `data/archive.ts`; keep those as the single source of truth.
- CV at `public/cv.pdf`.
- Site copy is in Indonesian (`lang="id"`).
- Redesign drivers (confirmed): current site is too heavy/complicated (3D statue, videos, 120-frame image sequence, fullpage scroll), still feels like the Vipul Kumar template it was adapted from, and projects do not stand out.

## Brand Commitments

- Name: Putu Ardi Sudarmika; short name: **Ardee**; personal site **ardee.dev**.
- Current role: **Frontend Developer** (employer and start date not yet provided: leave a fill-in, do not invent).
- Business: **ardel.dev**, a website-building service (https://ardeldev.vercel.app, Instagram @ardel.dev). The portfolio links to it as the path for freelance clients; ardee.dev stays the personal site.
- Logo: fox "A" mark, `public/img/Logo.png` (full) and `public/img/logo-mark.svg` (mark). Brand teal ~#0B445F; mustard "." accent.
- **User-pinned look (binding):** keep the old site's layout and positions (hero with role left, giant name marquee, "latest work" pill right; /work one project per screen; /about; /contact line form), refined only. Material: Apple liquid glass, exact (heavy frosted blur with content visible behind), with a light vintage touch (film grain only). Pure white ground (#ffffff, cool neutral greys, never warm/cream), Satoshi, light weights, soft cool ambient light behind the glass; light is the default theme, teal appears in dark mode. No statue. Light and dark mode; Indonesian / English toggle (default Indonesian); lightweight animation.

## Evidence on Hand

- 9 featured projects (`data/projects.ts`) plus a fuller archive (`data/archive.ts`); project images in `public/img/projects/` are **placeholders**: real screenshots still needed from the owner.
- Experience: 4 roles (freelance founder, 3 internships) in `data/data.ts`.
- Awards: 4 listed in `data/data.ts`.
- Education: Udayana University, B.Sc. Computer Science, 2026, GPA 3.88.
- No testimonials, client logos, or metrics confirmed: do not fabricate any.

## Product Principles

1. Work first: projects are the proof and must be the most visible thing.
2. Light and fast: no heavy media that delays the first meaningful view.
3. One person's voice, not a template.
4. Two clear exits: CV for recruiters, contact for clients.
