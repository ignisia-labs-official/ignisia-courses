# Independent audit score log

Each course is reviewed by an auditor who did not write or revise it. Scores are out of 10 on four criteria:

- **Correctness:** facts, code, citations and sources.
- **Design:** layout, interaction, accessibility and consistency.
- **Wording:** clarity, plain English and voice.
- **Teaching ability:** whether a beginner can learn and finish with a real result.

A course is done only when all four scores are 9.5 or higher. A score is never raised to end the loop. If a course is blocked, the real score and the open gap stay on record.

Full reports for every pass were written to `audit/reports/<slug>-pass<N>.md` in the project workspace. This score log is the durable summary kept in the repository.

## Final result

| # | Course | Passes | Final Correctness | Final Design | Final Wording | Final Teaching | Status |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | Offline-first web apps | 2 | 9.5 | 9.6 | 9.6 | 9.5 | Complete |
| 2 | The zero-cost stack for a solo builder | 4 | 9.5 | 9.5 | 9.5 | 9.5 | Complete |
| 3 | AI workflows for one-person teams | 2 | 9.5 | 9.5 | 9.5 | 9.5 | Complete |
| 4 | Getting cited by AI search | 3 | 9.5 | 9.5 | 9.5 | 9.5 | Complete |
| 5 | Payments for small businesses without a merchant account | 2 | 9.6 | 9.5 | 9.5 | 9.6 | Complete |
| 6 | Marketing a small app with no budget | 4 | 9.5 | 9.6 | 9.6 | 9.6 | Complete |
| 7 | Short video ads made with code | 2 | 9.5 | 9.6 | 9.6 | 9.6 | Complete |
| 8 | Shipping a real product safely | 3 | 9.5 | 9.5 | 9.5 | 9.5 | Complete |

All eight courses meet or exceed 9.5 on all four criteria. No course is blocked.

## Course 1: Offline-first web apps

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 01-A | 8.5 | 9.0 | 9.0 | 9.0 | Revise | Fixed the false cross-tab lock claim and added a lock wrapper, kept the cache write inside the fetch lifetime, handled 408/429/409/412 correctly, named the right quiz answer in text, aligned the test counts, added page-side worker update wiring, spelled out acronyms in templates and lessons, and expanded the glossary. Shared quiz, copy and rubric fixes were applied once for all courses. |
| 2 | Independent auditor 01-B | 9.5 | 9.6 | 9.6 | 9.5 | Pass | Closed. Three non-blocking suggestions are recorded in the pass 2 report. |

## Course 2: The zero-cost stack for a solo builder

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 02-A | 8.8 | 9.0 | 9.0 | 9.0 | Revise | Fixed the quiz arithmetic, separated EXPLAIN QUERY PLAN from rows read, added the Workers Caching billing exception, added local read-date caveats, defined R2, object storage, Class A and B operations, Wrangler, invocation and schema, added the full ship-it deployment path with two Cloudflare sources, and applied the shared mobile rubric fix. |
| 2 | Independent auditor 02-B | 9.2 | 9.5 | 9.4 | 9.0 | Revise | Corrected the Vercel Hobby pause wording in the deploy checklist, changed the estimate to 4 to 5 hours with an honest split, balanced the quiz key to two each of A to D, and expanded URL at first use. |
| 3 | Independent auditor 02-C | 9.3 | 9.5 | 9.5 | 9.5 | Revise | Wrapped all 20 raw source URLs in angle brackets so no full stop is glued to a URL. No lesson content changed. |
| 4 | Independent auditor 02-D | 9.5 | 9.5 | 9.5 | 9.5 | Pass | Closed. |

## Course 3: AI workflows for one-person teams

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 03-A | 8.5 | 9.0 | 9.0 | 8.5 | Revise | Fixed both scorecard example decisions, balanced the quiz key, changed the research note to six scorecard criteria, set an honest 3 to 4 hour estimate, expanded API and CSV, cleaned the source URLs and published the research notes as public pages with clickable lesson sources. |
| 2 | Independent auditor 03-B | 9.5 | 9.5 | 9.5 | 9.5 | Pass | Closed. Three non-blocking suggestions are recorded in the pass 2 report. |

## Course 4: Getting cited by AI search

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 04-A | 8.5 | 9.0 | 9.5 | 9.0 | Revise | Replaced the stale S4 source with MDN's robots meta tag page, corrected the OpenAI opt-out wording, softened the Google eligibility claim and added the Search Console generative AI check, fixed the citation log CSV to 18 columns, corrected the audit total to 34, matched lesson CSV samples to the templates, and set a 4 to 5 hour estimate. Shared mobile rubric and citation fixes were applied. |
| 2 | Independent auditor 04-B | 9.0 | 9.5 | 9.5 | 9.5 | Revise | Set research.sources to 19 to match the 19 numbered entries and wrapped the 17 raw URLs that still had a glued full stop. No lesson content changed. |
| 3 | Independent auditor 04-C | 9.5 | 9.5 | 9.5 | 9.5 | Pass | Closed. |

## Course 5: Payments for small businesses without a merchant account

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 05-A | 9.0 | 9.0 | 9.0 | 9.0 | Revise | Added a 5 minute buffer above Stripe's 30 minute minimum on expires_at, defined webhook at first use and corrected the signing wording, glossed HTTP header, POST, endpoint, raw body, 2xx and redirect, made the PCI glossary tag precise, and applied the shared mobile rubric and copy focus fixes. |
| 2 | Independent auditor 05-B | 9.6 | 9.5 | 9.5 | 9.6 | Pass | Closed. Non-blocking notes include quiz key spread, spelling consistency and test-mode receipt wording. |

## Course 6: Marketing a small app with no budget

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 06-A | 9.3 | 9.5 | 9.2 | 9.0 | Revise | Removed the unsupported buying-intent citation, defined buying intent, Reddiquette, CSV and engagement pods, fixed the review-reply template sentence, added the fourteen-day project calendar, rewrote the first Do this step, added the rules gate on repetition and balanced the quiz key. |
| 2 | Independent auditor 06-B | 9.7 | 9.6 | 9.6 | 9.6 | Pass | Closed on the course content. The parent then found that research.sources said 29 while the note has 28 numbered entries. The extra URL was an inline example, not a source. research.sources was corrected to 28 and the page now says "28 numbered sources". |
| 3 | Independent auditor 06-C | 9.3 | 9.6 | 9.6 | 9.6 | Revise | The corrected source count held. The only blocker was that all 28 raw source URLs still had a full stop glued to them. |
| 4 | Independent auditor 06-D | 9.5 | 9.6 | 9.6 | 9.6 | Pass | Closed after all 28 URLs were wrapped in angle brackets. |

## Course 7: Short video ads made with code

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 07-A | 8.5 | 9.0 | 9.0 | 8.8 | Revise | Removed the double caption burn and trimmed-clip mismatch, made loudnorm a required tested step, reproduced the final 20 second video and audio output, removed #ad from organic caption starters, removed the duplicate outcome, glossed technical terms, added a verified local Piper voice route with sources S19 to S23, set a 4 to 6 hour estimate, and applied the shared quiz, copy, citation and rubric fixes. |
| 2 | Independent auditor 07-B | 9.5 | 9.6 | 9.6 | 9.6 | Pass | Closed. The auditor independently reran the final FFmpeg commands and got 20.000000 seconds for both video and audio, with one caption burn. One non-blocking source-title version note is recorded in the report. |

## Course 8: Shipping a real product safely

| Pass | Auditor | Correctness | Design | Wording | Teaching | Result | What happened next |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Independent auditor 08-A | 8.8 | 9.0 | 9.2 | 8.8 | Revise | Made the Playwright test runnable, made the Turnstile action check fail closed, added MDN Permissions-Policy and Playwright and Turnstile sources, rewrote the test pyramid quiz, balanced the quiz key, set a 5 to 6 hour estimate, glossed HTTP, edge network and origin, added the HSTS and Report-Only notes, and applied the shared accessibility and citation fixes. |
| 2 | Independent auditor 08-B | 9.3 | 9.5 | 9.5 | 9.4 | Revise | Wrapped all 22 source URLs in angle brackets, added the required data-action="signup" and host matching instructions for the Turnstile widget, and expanded the bot-check test plan for missing-action, wrong-action and wrong-host tokens. |
| 3 | Independent auditor 08-C | 9.5 | 9.5 | 9.5 | 9.5 | Pass | Closed. A live Turnstile challenge and a real sign-up deploy were not run by the auditor. |

## Shared fixes made after pass 1

- Mobile rubric keeps the criterion column and hides only the long description. It is wrapped in a labelled, keyboard-focusable scroll region.
- Quiz options get visible text tags ("Correct answer", "Your choice"). Wrong-answer feedback names the correct option. The explanation is included in the polite live region.
- Copy buttons update their accessible name and announce success through a shared polite live region.
- Research notes are published as public static pages at `/research/<slug>/`. Every lesson lists clickable source tags that open the primary source, with a link to the research note for what each source supports.
- The private GitHub link was removed from learner-facing source copy.
- The "Do this" callout uses white instead of a warm tint. Copy-button focus uses the lighter flame colour on the dark code bar.

## Open items and limits

- No blocking course gap is open.
- No live payment, live Cloudflare deploy, live Turnstile challenge, live social post or real phone test was run during the audit loop. Code and commands were checked against primary documentation, and the FFmpeg path was run on test clips.
- Hosting is not part of this job. The static `dist/` output is ready for Cloudflare Pages later.
- Minor, non-blocking suggestions from the final pass of each course are recorded in that pass's workspace report. They do not block completion.
