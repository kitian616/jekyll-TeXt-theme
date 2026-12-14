# miyako projects

A small, searchable front page for my open source 4D projects: plugins, components and web apps.

Built with [Astro](https://astro.build). Code blocks are highlighted at build time by a custom 4D lexer for [Rouge](https://github.com/rouge-ruby/rouge).

## Requirements

- Node.js 20.19+, 22.12+ or 24+
- Ruby 2.7+ with the `rouge` gem

## Development

```sh
npm install
gem install rouge -v 4.7.0
npm run dev
```

If Ruby/Rouge is installed through a version manager, point the build at the right interpreter:

```sh
ROUGE_RUBY=/path/to/ruby npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The static site is written to `dist/`. The build fails with an explanatory error if Ruby or Rouge cannot be found.

## Deployment

Pushes to `master` are built and deployed by `.github/workflows/deploy.yml`. In the repository settings, **Pages → Source** must be set to **GitHub Actions** once; no branch-based Pages build is used.

## Adding a project

Projects live in [`src/data/projects.ts`](src/data/projects.ts). Each entry uses a display name, repository or app URL, description, category (`Plugin`, `Component`, `Webapp`), tags, optional `language`, and `featured: true` for the cards that appear first.

Plugins whose Windows binaries are code-signed carry `windowsSigned: '<release tag>'`; the card then shows a **Signed** badge linking to that release (the first signed one; it need not move with later releases). Set it only once that release's Windows `.4DX` (and any `.exe`/`.dll`) has been verified as signed. The fleet signing rollout in `miyako/4d-windows-signing` (`docs/fleet-rollout.md`) adds entries as each plugin ships its first signed release.

## Adding a note

Notes are Markdown files in `src/content/notes/`. Front matter:

```yaml
---
title: Simple SQLite Client
project: 4d-plugin-simple-sqlite-client
description: Run SQL statements against a SQLite database from 4D.
---
```

Set `note: <slug>` on the matching project entry to link the card to `/notes/<slug>/`. Fence 4D code with `4d`:

````markdown
```4d
status:=SQLite EXECUTE ($path; $sql; $values)
```
````

The lexer understands 4D keywords, commands, constants, system variables, strings, comments and numbers, including the French token set.

## How highlighting works

1. [`scripts/rouge_4d.rb`](scripts/rouge_4d.rb) defines the 4D lexer (`Rouge::Lexers::FourD`).
2. [`scripts/highlight.rb`](scripts/highlight.rb) receives batches of `{lang, code}` on stdin and returns Rouge HTML.
3. [`src/lib/rehype-rouge.mjs`](src/lib/rehype-rouge.mjs) runs during the Astro build, replaces Markdown code blocks, and caches results per page.

Unknown fence languages fall back to plain text.

## Layout

```
scripts/            Rouge lexer and highlighter CLI
src/components/     project card
src/content/notes/  Markdown notes collection
src/data/           curated project list
src/layouts/        shared page shell, theme toggle
src/lib/            rehype plugin for build-time highlighting
src/pages/          home, note pages, 404
src/styles/         design tokens, layout, Rouge theme
```
