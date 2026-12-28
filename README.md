# Redis Journal

A personal engineering journal about learning how Redis works and using those lessons to build a Rust server. The journal lives in its own repository. It includes an interactive SET walkthrough, a key expiration experiment and a roadmap.

## Run locally

Use Node.js 22.14 or newer with npm. The site only listens on the local machine. Both experiments run in the browser and need no database.

```sh
npm ci
npm run dev
```

Open [the journal](http://127.0.0.1:8823/). For a production preview, stop the dev server, then run `npm run check` followed by `npm start`. The check runs the Node tests and builds all pages. The separate study notebook can keep using port 8822.

## Write an entry

1. Add a file under `content/`, for example `empty-strings.mdx`. Start with the opening paragraph. The reader supplies the title and date.
2. Add a record to `content/index.mjs` in reading order. Use the filename without its extension as the slug. Give it a unique path with a trailing slash, a title, a description, a date in YYYY-MM-DD form and a list of source links. Use `Journal` or `Experiment` for the kind.
3. Write section headings as `<h2 id="prediction">My prediction</h2>` so readers can link to them. Import an interactive component only where it clarifies a result.
4. Run `npm run check`, read the page locally and commit the entry with the experiment or test that supports it.

Each entry can start from a question, a prediction, a reproducible example, what happened and what remains unclear. Link to a specific source version for implementation details. Distinguish simulation results from measurements against Redis. Revisit earlier entries with dated corrections and links to the relevant commits.

## Project structure

- `content/` holds the MDX entries and navigation metadata.
- `app/` contains the Next.js App Router pages, metadata and monochrome themes.
- `components/` contains the reader and interactive illustrations.
- `tests/` checks internal references and counter behavior.

The site prerenders local MDX at build time. Only include trusted MDX because it can execute code. The theme preference stays in this browser. The site does not load private notes or progress from the study notebook.
