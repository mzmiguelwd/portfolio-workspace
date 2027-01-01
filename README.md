# Miguel Zuluaga's portfolio

My portfolio as a full-stack developer, in English and Spanish: four projects, the decisions behind them and what each one cost.

**Live site:** https://mzmiguel.com

![The home page, with the headline "I build software and keep it running" and the Naticake project](docs/images/home.png)

## How it works

```mermaid
flowchart LR
  PR[Pull request] -->|checks pass| Main[main]
  Main --> Build[Check and build]
  Build -->|same files| Publish[Publish]
  Publish -->|temporary permission| S3[(Private S3 bucket)]
  Publish -->|clears the cache| CF[CloudFront]
  S3 --> CF
  CF -->|HTTPS| Visitor[Visitor]
```

Merging a pull request publishes the site. The pipeline builds it once, uploads those same files and finishes only when the live site reports the new commit in [`/version.txt`](https://mzmiguel.com/version.txt).

## Tech stack

- **Astro** builds the pages as static HTML and adds JavaScript only where a page needs it.
- **TypeScript** finds type errors before the site is published.
- **Vitest and Playwright** test the code and the built site, in a real browser.
- **axe** looks for accessibility problems on every page.
- **Prettier** keeps the format consistent.
- **GitHub Actions** runs the checks and publishes the site, without stored AWS keys.
- **Terraform** describes the AWS resources: S3, CloudFront, the certificate and the permissions of the pipeline.

## Decisions

I record the important technical decisions in `docs/adr`:

1. [Why I chose Astro](docs/adr/0001-site-technology.md)
2. [Why the site is on AWS and not on my own server](docs/adr/0002-hosting.md)

## Getting started

You need Node.js 26. The version is set in `.nvmrc`.

```sh
git clone https://github.com/mzmiguelwd/portfolio-workspace.git
cd portfolio-workspace
npm ci
npm run dev
```

Then open `http://localhost:4321`.

The browser tests need Chromium. Install it once, and again after updating Playwright:

```sh
npx playwright install chromium
```

## Scripts

| Command                | Action                                   |
| :--------------------- | :--------------------------------------- |
| `npm run dev`          | Starts the development server            |
| `npm run build`        | Builds the site into `dist/`             |
| `npm run preview`      | Serves the last build locally            |
| `npm run check`        | Checks the types                         |
| `npm test`             | Runs the unit tests                      |
| `npm run test:e2e`     | Tests the last build in a browser        |
| `npm run format`       | Formats all the files                    |
| `npm run format:check` | Checks the format without changing files |
| `npm run verify`       | Runs all the checks and the build        |

## Project structure

| Folder                 | Content                                            |
| :--------------------- | :------------------------------------------------- |
| `src/content/projects` | The case studies, in `en` and `es`                 |
| `src/i18n`             | The texts of the interface and the language routes |
| `src/components`       | The parts of each page                             |
| `infrastructure`       | The AWS resources, in Terraform                    |
| `e2e`                  | The tests that open the built site                 |
| `docs/adr`             | The technical decisions                            |

## Infrastructure

Changes to AWS are applied by hand, after reading the plan. The pipeline can publish the site, but it can't change the infrastructure.

```sh
terraform -chdir=infrastructure init
terraform -chdir=infrastructure plan
terraform -chdir=infrastructure apply
```

These commands need access to my AWS account.

## How changes reach the site

I create a branch, commit my changes and open a pull request. When the checks pass, I squash and merge it, and the pipeline publishes the result. Direct pushes to `main` are blocked.
