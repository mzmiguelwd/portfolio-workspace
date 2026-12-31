# Miguel Zuluaga's portfolio

The source code of my portfolio: a website where recruiters and developers can explore my projects and the technical decisions behind them.

## Status

The site is in development and is not online yet. The project setup and the automated checks are ready, and the next step is to build the pages.

## Tech stack

- **Astro** builds the pages as static HTML and adds JavaScript only where a page needs it. Most of this site is content, so it does not need a full React application.
- **TypeScript** finds type errors before the site is published.
- **Prettier** keeps the format consistent, so reviews focus on the code.
- **GitHub Actions** runs the same checks on every pull request, so nothing depends on someone remembering to run them.

## Decisions

I record the important technical decisions in `docs/adr`. The first one explains [why I chose Astro](docs/adr/0001-site-technology.md).

## Getting started

You need Node.js 26. The version is set in `.nvmrc`.

```sh
git clone https://github.com/mzmiguelwd/portfolio-workspace.git
cd portfolio-workspace
npm ci
npm run dev
```

Then open `http://localhost:4321`.

## Scripts

| Command                | Action                                   |
| :--------------------- | :--------------------------------------- |
| `npm run dev`          | Starts the development server            |
| `npm run build`        | Builds the site into `dist/`             |
| `npm run preview`      | Serves the built site locally            |
| `npm run check`        | Checks the types                         |
| `npm test`             | Runs the unit tests                      |
| `npm run format`       | Formats all the files                    |
| `npm run format:check` | Checks the format without changing files |
| `npm run verify`       | Runs all the checks and the build        |

## How changes reach main

I create a branch, commit my changes and open a pull request. GitHub Actions then checks the format, types, tests and build. When the checks pass, I squash and merge the pull request and delete the branch. Direct pushes to `main` are blocked.
