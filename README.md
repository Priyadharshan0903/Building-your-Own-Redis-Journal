# Priyadharshan’s Journal

An engineering journal on building Redis in Rust. Read the first case study on the home page or browse [all entries](http://127.0.0.1:8823/entries/) by date. The series covers clients, TCP, command loops, borrowed slices and expiry.

## Read locally

Use Node.js 22.14 or newer with npm. The journal listens on loopback. All visual demonstrations run in the browser. Only the optional terminal exercises need local command-line tools.

```sh
npm ci
npm run dev
```

Open [the journal](http://127.0.0.1:8823/). To preview a production build, stop the development server, run `npm run check` and then `npm start`. The separate study notebook uses port 8822.

On wide screens the left margin shows the reading order. Ferris walks across the header as you scroll. At the start, a raised arrow leads to the previous chapter. At the flag, a matching arrow leads to the next chapter or the study plan after the last entry. The journal respects your system’s reduced motion preference.

Press ⌘ K on macOS or Ctrl K on Windows and Linux to search the journal. Use the arrow keys to choose a result and Enter to open it. Search includes section titles, paragraphs and code from all published MDX pages. The index is built locally and queries stay in the browser.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) tests the journal and uploads a `github-pages` artifact on branch pushes and pull requests to `main`. Open the run in the **Actions** tab to download it for seven days. Only a push to `main` or a manual run on `main` publishes the site. Keep **Settings → Pages → Source** set to **GitHub Actions**.

To reproduce the Pages checks locally, run these commands after `npm ci`.

```sh
(
  export PAGES_BASE_PATH=/Building-your-Own-Redis-Journal
  npm run check && node --test tests/pages-export.mjs
)
```

The static files in `out/` expect to be served under `/Building-your-Own-Redis-Journal/`. Run `npm run build` without that variable before using `npm start` again.

## Write an entry

1. Add an MDX file under `content/`. Open with the problem and a concrete example. Place an interactive figure next to the finding it explains. The reader adds the title, description, date, byline and section outline.
2. Add a record to `content/index.mjs` in reading order. Give it a slug matching the filename, a unique path with a trailing slash, a short series label, title, date, subject, description and source links. Add a small spot illustration in `components/JournalArt.jsx`. Preserve published links.
3. Use headings such as `<h2 id="prediction">Predict the reply</h2>`. Introduce a concept through a concrete example, let the reader predict an outcome, then explain it. Distinguish simulations from observations and link to a specific source version for implementation details.
4. Run `npm run check`, read the page locally and commit the entry with the experiment or test that supports it.

Use fenced blocks with `rust`, `bash`, `redis` or `text` for source code, shell commands, Redis commands or output. To pair an example with its expected output, wrap a Rust fence and a text fence in `<Example>` and `</Example>` with blank lines around each fence. See `content/string-slices.mdx`. Shiki applies VS Code’s Dark+ colours at build time. The tabs show saved examples and copy the selected text without line numbers.

## Project structure

- `content/` holds the MDX entries and navigation metadata.
- `app/` contains the Next.js App Router pages, metadata and paper themes.
- `components/Sketch.jsx` supplies the shared Rough.js drawings. Newsreader, Inter and Patrick Hand are bundled with the site.
- `components/FerrisTrail.jsx` contains a hand-drawn version of [Ferris the Rustacean](https://rustacean.net/), released under CC0 by Karen Rustad Tölva.
- `tests/` checks internal references, series navigation and counter behavior.
- `STUDY.md` is the separate learning handoff. It stays out of the rendered journal.

Next.js prerenders the entries at build time. Only include trusted MDX because it can execute code. The theme preference stays in this browser.
