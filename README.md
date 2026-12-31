# Ignisia Courses

A library of eight real, interactive courses for Ignisia Labs, the small software studio behind Prepd and Docket.

The site is a static Astro build. It has no backend, no runtime AI service, no accounts, no analytics and no tracking. It is ready to deploy to Cloudflare Pages later; hosting is not part of this repository's current job.

## What is in the library

| # | Course | Promise | Time | Research |
|---|--------|---------|------|----------|
| 1 | Offline-first web apps | Build a web app that still works with no signal, then syncs when the phone returns. | 3 to 4 hours | [research/01-offline-first-web-apps.md](research/01-offline-first-web-apps.md) |
| 2 | The zero-cost stack for a solo builder | Ship a real app on free tiers (Cloudflare Workers and D1, Pages, Vercel) with no server bill. | 4 to 5 hours | [research/02-zero-cost-stack.md](research/02-zero-cost-stack.md) |
| 3 | AI workflows for one-person teams | Use AI agents to plan, build, test, score and post, with rules that keep output honest. | 3 to 4 hours | [research/03-ai-workflows-solo.md](research/03-ai-workflows-solo.md) |
| 4 | Getting cited by AI search | Make a product show up in ChatGPT and Perplexity answers, not only on Google. | 4 to 5 hours | [research/04-ai-search-citations.md](research/04-ai-search-citations.md) |
| 5 | Payments for small businesses without a merchant account | Booking tools that take money with one-off checkouts, no stored cards and no card needed to start. | 3 hours | [research/05-payments-without-merchant-account.md](research/05-payments-without-merchant-account.md) |
| 6 | Marketing a small app with no budget | Use Reddit, Quora, Threads, Pinterest and comparison lists, with no paid ads and no fake reviews. | 3 hours | [research/06-no-budget-marketing.md](research/06-no-budget-marketing.md) |
| 7 | Short video ads made with code | Build 9:16 ads from real footage, a neural voice and captions, and score every one before posting. | 4 to 6 hours | [research/07-code-made-video-ads.md](research/07-code-made-video-ads.md) |
| 8 | Shipping a real product safely | Tests, a security audit, rate limits, headers and a bot check that does not break sign-up. | 5 to 6 hours | [research/08-ship-safely.md](research/08-ship-safely.md) |

Times on the course pages are estimates and include reading, exercises and the final project. Each course page lists the exact reading time separately. Research notes are also published as static pages at `/research/<slug>/`, so every source tag in a lesson can be opened by a learner without repo access.

## Repository layout

```
research/                  One research note per course: key ideas, evidence, steps, sources, field experience
public/templates/<slug>/   Downloadable templates: worksheets, checklists, briefs, prompts, code, CSV files
src/data/courses/          One JSON file per course: lessons, quizzes, exercises, project, rubric, glossary
src/pages/                 Home page, the dynamic course page and public research note pages
src/components/            Shared mark and layout pieces
src/layouts/               Shared HTML shell and footer
src/scripts/               Browser-only progress, quiz, checklist and copy-button logic
src/styles/global.css      One light-only design system for all eight courses
scripts/validate-courses.mjs  Content and template checks
audit/score-log.md         Independent audit passes, four scores per course and fixes
```

## Design rules

- Light theme only. White paper `#ffffff`, near-black ink `#111111`, flame oranges `#D97726` and `#F3A850`.
- Manrope is self-hosted through the bundled `@fontsource-variable/manrope` package. No serif fonts.
- No cream backgrounds, gradients, glassmorphism, dark mode, pop-ups or countdown timers.
- No em dashes. No hype words. Short sentences, active voice, plain English.
- Keyboard usable, visible focus, high contrast, reduced-motion respected. Code blocks are focusable and have copy buttons. Icons and decorative elements are hidden from assistive technology or labelled.
- No accounts and no network calls for progress. Progress is saved in `localStorage` under `ignisia-progress:<slug>`.

## Wording rules for writers

1. Use plain English and short sentences.
2. Avoid hype and filler. The validator blocks a list of overused words, including the ones in `scripts/validate-courses.mjs`.
3. Do not use em dashes. Use a full stop, comma, colon or brackets.
4. Spell out an acronym the first time it appears.
5. Say what a step does and why.
6. Never invent a statistic, quote, study, customer, review or case-study number.
7. When a claim has no source, label it as "our field experience" or drop it.
8. Case studies are anonymous and honest: Prepd (free meal-planning web app, works offline, syncs, Cloudflare Worker + D1, Vercel, no account needed to try) and Docket (booking and payment tool for small businesses). No private user data, no competitor named, no invented numbers.

## Content format

Each course is one JSON file at `src/data/courses/<slug>.json`. The page renders it through `src/pages/courses/[slug].astro`. Lesson bodies and "do" steps are Markdown strings. The validator checks:

- 4 or more modules, 2 or more lessons per module, 8 or more lessons per course.
- Each lesson: 2 to 8 minutes, Markdown body, a concrete "do" step, optional code sample with `language`, `label`, `source`.
- Each module: 1 or more quiz questions with 4 options, a correct answer index (0 to 3), a real explanation, and an exercise with 3 or more checklist items.
- A final project with brief, 3 or more steps, 2 or more deliverables and a rubric of at least 4 rows worth 20 or more points in total.
- 5 or more downloadable templates whose files exist under `public/templates/<slug>/`.
- A research note with Key ideas, Supporting details, Steps, Sources, at least 10 source URLs and the read date `2026-12-31`.
- No banned wording and no em dashes.

The validator warns if a lesson has no code sample. Add code samples where they help, especially in technical courses.

Example lesson object:

```json
{
  "id": "m1l1",
  "title": "A short, specific title",
  "minutes": 5,
  "body": "One idea, a concrete example and why it matters. Use Markdown: paragraphs, lists, inline `code`, tables and links.",
  "code": { "language": "javascript", "label": "Queue a write", "source": "await queue.add(...)" },
  "do": "Write one sentence that starts a real action on the student's own product."
}
```

## Develop and build

Requires Node 20 or later.

```bash
npm install
npm run dev       # local dev server on port 3000
npm run validate  # content, wording and template checks
npm run build     # static output to dist/
npm run verify    # validate, then build
```

The build writes static files to `dist/`. For Cloudflare Pages later, use build command `npm run build` and output directory `dist`.

## Research and audit

Research notes record the date each source was read. Prices, free-tier limits and product policies change, so check the linked primary source before relying on a number for a live product.

The independent audit is logged in [audit/score-log.md](audit/score-log.md). An auditor who did not write a course scores it out of 10 for Correctness, Design, Wording and Teaching ability, and sends specific fixes back to the course builder until every score reaches 9.5 or higher. Scores are never raised to end the loop.

## Licence and ownership

Ignisia Courses is a product of Ignisia Labs. All rights reserved unless a separate licence is added.
