# Redis Journal

An illustrated book about Redis and Rust. Start with the life of one write, then explore TCP connections, a keyboard command loop, Rust string slices and key expiry. A study plan connects the chapters to practical exercises.

## Read locally

Use Node.js 22.14 or newer with npm. The journal listens on loopback. All visual demonstrations run in the browser. Only the optional terminal exercises need local command-line tools.

```sh
npm ci
npm run dev
```

Open [the journal](http://127.0.0.1:8823/). To preview a production build, stop the development server, run `npm run check` and then `npm start`. The separate study notebook uses port 8822.

## Write a chapter

1. Add an MDX file under `content/`. The reader supplies the title, introductory question and chapter tabs. Begin with a drawing that shows the whole idea before the text breaks it down.
2. Add a record to `content/index.mjs` in reading order. Give it a slug matching the filename, a unique path with a trailing slash, a short tab label, title, description and source links. Preserve published links.
3. Use headings such as `<h2 id="prediction">Predict the reply</h2>`. Introduce a concept through a concrete example, let the reader predict an outcome, then explain it. Distinguish simulations from observations and link to a specific source version for implementation details.
4. Run `npm run check`, read the page locally and commit the chapter with the experiment or test that supports it.

## Project structure

- `content/` holds the MDX chapters and navigation metadata.
- `app/` contains the Next.js App Router pages, metadata and paper themes.
- `components/Sketch.jsx` supplies the shared Rough.js drawings. Patrick Hand is bundled with the site. Neither needs a CDN.
- `tests/` checks internal references, chapter navigation and counter behavior.
- `STUDY.md` is the separate learning handoff. It stays out of the rendered journal.

Next.js prerenders the chapters at build time. Only include trusted MDX because it can execute code. The theme preference stays in this browser.
