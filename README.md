# Quantum Visualization Zoo

A classified, browsable catalog of 251 visualizations used in quantum information
theory, quantum computing and quantum hardware. Each entry has an example plate drawn
in the browser, an explanation of what it shows and how to read it, notes on the
example, where it is used, related entries, and links for further study.

## Open it

To run it locally, clone the repository and open `index.html` in a modern browser,
or serve the folder with any static server (for example `python3 -m http.server`).
No build step is needed. Offline, fonts fall back to system fonts and external links
will not open, but every plate and explanation works.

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
- `favicon.svg`: the browser tab icon (see Credits).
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

## Credits

The browser tab icon (`favicon.svg`) is the "atom" icon from
[Iconoir](https://iconoir.com), recolored. It is used under the MIT License:

```
MIT License

Copyright (c) 2021 Luca Burgio

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
