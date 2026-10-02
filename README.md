# Quantum Visualization Zoo

A classified, browsable catalog of 251 visualizations used in quantum information
theory, quantum computing and quantum hardware. Each entry has an example plate drawn
in the browser, an explanation of what it shows and how to read it, notes on the
example, where it is used, related entries, and links for further study.

## Open it

Unzip and open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge).
No server or build step is needed. Offline, fonts fall back to system fonts and
external links will not open, but every plate and explanation works.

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
