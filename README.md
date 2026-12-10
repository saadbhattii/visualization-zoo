# Quantum Visualization Zoo

A classified, browsable catalog of 251 visualizations used in quantum information
theory, quantum computing and quantum hardware. Each entry has an example plate drawn
in the browser, an explanation of what it shows and how to read it, notes on the
example, where it is used, related entries, and links for further study.

![The catalog home page](docs/preview-home.png)

## Open it

The site is published with GitHub Pages at
**https://saadbhattii.github.io/visualization-zoo/**.

To run it locally, clone the repository and open `index.html` in a modern browser,
or serve the folder with any static server (for example `python3 -m http.server`).
No build step is needed. Offline, fonts fall back to system fonts and external links
will not open, but every plate and explanation works.

## Deployment

`.github/workflows/pages.yml` runs on every push to `main`: it runs
`test/validate.js`, copies the site files into `_site`, and deploys them to GitHub
Pages. To turn it on once, go to Settings, Pages, and set the source to
"GitHub Actions".

## Pages

- Catalog: search, and filter by family (22), domain (3) and form (5).
- One page per visualization (`#/v/<id>`), with a label saying whether the plate is
  computed exactly, simulated, illustrative, schematic, or a notation/layout diagram,
  and a Download SVG button. Left and right arrow keys move through the catalog.
- Classification: family by form and family by domain tables, and the full index.
- Learning paths: nine suggested reading orders.
- About and method: merged duplicates, how plates are made, checks and limits.

## Files

- `index.html`, `css/style.css`, `js/app.js`: the site.
- `favicon.svg`, `404.html`, `.nojekyll`: hosting files for GitHub Pages.
- `js/lib.js`: shared SVG and physics helpers (plots, heatmaps, Bloch spheres,
  circuits, graphs, Wigner functions, a small state-vector simulator).
- `js/cats.js`: the classification scheme and the list of merged items.
- `js/zoo/*.js`: one file per group of families; each entry is a `V({...})` call
  with its text and a `draw()` function that returns an SVG string.
- `test/validate.js`: run `node test/validate.js` to check every entry and render
  every plate to `/tmp/svg` (set `OUT=folder` to change it).

## Numbering

Numbers follow the original list of 263 candidates (130 from the starting list plus
133 additions). Twelve near-duplicates were merged, so 251 numbers are used.
