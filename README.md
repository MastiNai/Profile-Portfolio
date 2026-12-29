# Mohammad Sami — Profile Portfolio

A responsive developer portfolio built with Next.js, TypeScript and React. It features six project case studies, current and past employment, education, technical skills, engineering notes, a print-ready Resume, an expandable local search, public GitHub activity, and an interactive portfolio terminal.

## Features

- Filterable project cards with subtle velocity-responsive motion.
- Dedicated case studies covering architecture, implementation, verification and next steps.
- Expandable search: projects, skills, experience, articles and pages; keyboard shortcuts and local content index.
- Optional Tap Guide: hover/focus hints and touch-friendly guidance.
- Responsive desktop and mobile layouts, including reduced-motion support.
- Clickable professional contact links and print-ready Resume.
- Static export with no server or database required.

## Local development

Requires Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Build and verify

```bash
npm run build
npm run typecheck
```

The root-path build is generated in `out/`. To preview it, run `python -m http.server 8123 --bind 127.0.0.1 --directory out` and open http://127.0.0.1:8123/.

## GitHub Pages

The repository includes a prebuilt static export at its root for the `/Profile-Portfolio` base path, with `.nojekyll`. The Next.js source is in `app/`; the original profile image is in `public/`. For GitHub Pages, the publishing source can be configured as main / root. Actual hosting status has not been verified.

When updating a published build, generate a repository-path static export. In PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/Profile-Portfolio"
npm run build
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

Copy the contents of `out/` into the repository root and ensure `.nojekyll` remains present. Remove obsolete generated chunks and route export files while preserving source files.

## Usage

- Search: click the search icon or press Ctrl+K / Cmd+K, then type a project, tool, employer or topic.
- Tap Guide: desktop hover/focus shows hints; on touch, enable the guide pill, tap a highlighted item for help, and tap again to activate.
- Velocity tilt: pointer-responsive project cards; disabled on touch and with reduced motion.
- Resume: use Print / save as PDF. The Resume is a draft for review.
- GitHub activity: fetches public repositories where API access is available and falls back to links if unavailable.

See `TEST-RESULTS.md` for local verification and limitations. All project screenshots/diagrams and statuses are labeled honestly.
