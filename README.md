# davidelocatelli.dev

My personal portfolio: who I am, the projects I've worked on, and a collection of resources I find useful.

## Built with

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack), with every page rendered statically
- [Tailwind CSS](https://tailwindcss.com/) v4, configured in `src/styles/tailwind.css`
- [Motion](https://motion.dev/) for the interactive animations, and plain CSS for the rest
- [MDX](https://mdxjs.com/) for the project pages, with [Shiki](https://shiki.style/) for code blocks

## Getting started

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command       | What it does                   |
| ------------- | ------------------------------ |
| `pnpm dev`    | Starts the development server  |
| `pnpm build`  | Builds the site for production |
| `pnpm start`  | Serves the production build    |
| `pnpm lint`   | Runs ESLint                    |
| `pnpm pretty` | Formats the code with Prettier |

## Project structure

```
src/
├── app/                # Routes, metadata, sitemap and Open Graph image
├── components/         # UI, animations and MDX components
├── content/projects/   # One MDX file per project, with its screenshots
├── data/resources/     # The lists shown on the resources pages
├── lib/                # Helpers: projects, link previews, theme, site config
└── styles/             # Tailwind CSS entry point and theme
```

### Adding a project

Create `src/content/projects/<slug>.mdx`. It's served at `/projects/<slug>` and listed on `/projects` automatically. The file exports a `project` object with its details (`title`, `description`, `year`, `tags`, `cover` and an optional `link`) followed by the page's content.

`cover` is either a screenshot, shown in an animated browser window, or a component made for that project.

### Unfinished pages

`/resources/learning` and `/resources/ui-kits` aren't finished: they work with `pnpm dev` and return a 404 in production.

Projects can be hidden in the same way: with `draft: true`, a page is a 404 in production and it's left out of the project list and the sitemap.
