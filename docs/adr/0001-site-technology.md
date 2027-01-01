# ADR 0001: Technology for the portfolio site

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

The site presents projects and case studies. Almost all of its content is fixed text and images.

It needs:

- Two languages, English first, each with its own URL.
- A light and a dark theme, chosen before the page is painted.
- A few interactive parts, such as a project switcher, an image comparison and a small game.
- Fast loading, accessibility, automated tests and automatic deployment.
- Static files that can be hosted anywhere.

I already know React. I wanted to learn an efficient alternative, but only if it improved the site.

## Options

| Option                               | In favor                                                                                        | Against                                                                                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Next.js with React                   | I know React, and it is common in job ads                                                       | Sends the React runtime to every visitor for content that rarely changes                     |
| SvelteKit                            | Small output, pleasant for interactive apps                                                     | Designed for applications. A new component language for a page that is mostly content        |
| Eleventy                             | Very simple, no browser JavaScript by default                                                   | Types, images, content validation and translations need more manual setup                    |
| Only HTML, CSS and JavaScript        | No dependencies                                                                                 | Two languages and several case studies would mean repeated HTML, or writing my own generator |
| **Astro with native web components** | HTML by default, JavaScript only where it is needed, typed content and built-in language routes | A new tool to learn, with frequent major versions                                            |

## Decision

Use **Astro** to generate static HTML, and **web platform features** for the interaction:

- **Custom elements in TypeScript** for each interactive part. No React.
- **CSS and the View Transitions API** for motion, with a plain fallback.
- **CSS custom properties** for the themes.
- **Content collections** for the case studies, with a schema that fails the build when a field is missing.
- **Routes:** `/` for English and `/es/` for Spanish.

### Why I chose it

This site is mostly static content: text, images and a few interactive demos. Astro fits that better because it sends plain HTML by default and only loads JavaScript where a page needs it. React is a good tool, but here it would include code that visitors don't need. The trade-off is that I have to manage some parts by hand that React handles automatically, such as state and DOM updates.

## Consequences

**Good**

- Visitors can read the content before any script runs, and it still works if a script fails.
- Each interactive part can be loaded and tested separately.
- The output is static, so the hosting can change without rewriting the site.

**Costs**

- State and DOM updates are written by hand. If one part becomes complex, Astro allows a framework component for that part only.
- Astro released two major versions in 2026. Upgrades must be planned.
- TypeScript stays on version 6 for now, because `@astrojs/check` 0.9.12 does not accept version 7 yet.

## How I will know it was a good choice

- The case studies can be read with JavaScript turned off.
- Lighthouse scores 95 or more in performance and accessibility on mobile.
- The home page sends less than 50 KB of compressed JavaScript.

These were the targets. The results on the published site, on 2027-01-01:

- The case studies can be read with JavaScript turned off.
- Lighthouse gives 100 in performance and accessibility on mobile.
- The home page sends 1.3 KB of compressed JavaScript.
