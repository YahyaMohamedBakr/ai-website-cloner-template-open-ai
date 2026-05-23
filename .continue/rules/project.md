<!-- AUTO-GENERATED from AGENTS.md -- do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---
# Website Reverse-Engineer Template (Vanilla HTML/CSS/JS)

## What This Is
A reusable template for reverse-engineering any website into clean, framework-agnostic HTML, CSS, and JS using AI coding agents. Run `/clone-website <url1> [<url2> ...]` to clone any site.

## Output
The pipeline generates flat static files under `output/` ready to drop into any project — WordPress, Laravel, React, or plain static hosting.

## Tech Stack
- **Output:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Tailwind CSS v4 (used during extraction for design tokens — the output is plain CSS)
- **Dev server:** Any static file server (e.g. `npx serve output/`)

## Commands
- `npm run dev` -- Start dev server serving `output/`
- `npm run build` -- Validate output structure

## Design Principles
- **Pixel-perfect emulation** -- match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** -- match 1:1 first, customize later
- **Real content** -- use actual text and assets from the target site, not placeholders
- **Beauty-first** -- every pixel matters

## Project Structure
```
output/
  pages/
    index.html            # Assembled page (imports sections)
    sections/             # Section HTML partials
  css/
    styles.css            # Global CSS (design tokens, base resets)
    components/           # Per-component CSS
  js/
    main.js               # Extracted behaviors (scroll, hover, tabs, etc.)
  assets/
    images/               # Downloaded images
    videos/               # Downloaded videos
    fonts/                # Downloaded/copied fonts
    icons/                # Extracted SVG icon files
    seo/                  # Favicons, OG images
docs/
  research/               # Inspection output (design tokens, components, layout)
    components/           # Component spec files (.spec.md)
  design-references/      # Screenshots for every section
scripts/                  # Asset download scripts
```

## Code Style
- Semantic HTML5 (`<header>`, `<section>`, `<nav>`, etc.)
- BEM-like CSS class naming or whatever matches the target site
- Vanilla JS (no jQuery, no frameworks), extracted from target behaviors
- 2-space indentation
- Responsive: mobile-first

## MOST IMPORTANT NOTES
- When launching agent teams, always have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.
