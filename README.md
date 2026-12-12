# Beadbuddy

A light, browser-local image-to-bead-pattern workbench. There are no runtime dependencies, external fonts, image uploads, or conversion APIs.

## Run locally

Use Node.js 18 or newer. From this directory, run `npm run dev`, then open http://127.0.0.1:4173. Run `npm test` for the pattern-engine checks. The `dist/` directory is the complete static application and can be hosted by any static web server. Open it through HTTP rather than double-clicking `index.html`, because the JavaScript uses ES modules.

## Using the workbench

- On desktop the workbench fills the window: the chart grows to the available space, and the setup and color panels scroll on their own.
- Drop or paste (Ctrl+V) an image anywhere on the page to start a new pattern.
- Hovering the chart shows a ring and row/column guides on the bead under the pointer, plus a live preview when painting or erasing.
- Hover a color in the key to spotlight its beads in the chart. Double-click a color to paint with it.
- Color edits (hex, symbol, name, code) apply live and can be undone.
- When a setup change rebuilds the chart over manual edits, or you merge colors or clear progress, the toast offers **Undo**.
- Press `?` for every shortcut. Highlights: `V B E I M` tools, Ctrl+scroll or `+ −` to zoom, `0` to fit, Space+drag or middle-drag to move, `1–9` and `[ ]` to choose colors, hold `F` to spotlight a color, `G`/`S` to toggle grid or symbols, Ctrl+S to save a project file.

## Features

- Phone-first section navigation, a live setup preview, large touch targets, pan/pinch chart gestures, and a compact workbench with no intro banner.
- A crop-and-fit step before using custom images: free or fixed-ratio crops, draggable corners, pinch/slider zoom, rotation, flipping, reset, and grid-fit options. Crop cancellation preserves the current project. Existing source images can be cropped again.

- A searchable 100-sample library: 20 cocktails, 12 bar tools, 8 football motifs, 20 club/national team shirts, 16 other sports, 16 fruits, and 8 extras. All artwork is original and code-drawn, with transparent backgrounds, conversion presets, and device-local favorites. Open `/#samples` to launch the library directly.

- PNG, JPEG, WebP, GIF (decoded frame), AVIF, and BMP input, up to 20 MB. Inputs are normalized to a maximum 2048-pixel edge for local processing.
- Loom/square, brick stitch, flat even-count peyote, and square fuse-bead layouts with stitch-specific bead geometry.
- Live bead width, color limit, brightness, contrast, background removal, image fit, and custom bead-dimension controls. Setup changes are debounced by 180 ms and can be undone.
- Deterministic weighted color clustering, optional background-color removal, transparent empty cells, and custom color symbols, names, and stock codes.
- Paint, erase, pick, and inspect tools; individual or row-based completion marks; undo and redo.
- A text row chart, including the combined first two peyote stitch rows and alternating later stitch passes.
- Local IndexedDB autosave and a portable JSON project format containing the chart, palette, completion marks, settings, and normalized source image.
- Labeled PNG and SVG charts, CSV inventory with a 10% spare allowance, a plain-text row chart, and print/PDF pages with an overview, key, chart tiles, and row lists.
- A sourced stitch guide and connectivity notices for disconnected regions and shaped patterns.

## Pattern conventions

Coordinates are 1-based from the image's top left. Brick rows alternate a half-bead horizontal offset. Peyote columns alternate a half-bead vertical offset, with the leftmost foundation bead half a bead lower than its neighbor. The initial pickup runs left to right through the first bead in every column. The first return pass fills the next bead in columns 2, 4, 6, ... from right to left; the next pass fills columns 1, 3, 5, ... from left to right. This convention keeps the foundation pickup, chart geometry, and written chart consistent.

Empty positions appear as dots in row lists. Those positions must not be picked up as beads. Charts with empty areas and changing outlines require the maker to plan shaping, turns, joins, and separate starts. The converter generates bead placement and chart-reading order, not a complete construction or thread-path tutorial. See [RESEARCH.md](RESEARCH.md) for the research and scope decisions.

## Data and limitations

Image conversion and saved patterns stay in the visitor's browser. On the hosted Site, platform sign-in controls access to the page; it is independent of the browser-local conversion engine. Clearing browser storage removes local autosaves. Download a project JSON to keep a durable copy or move between devices.

Image colors are approximations, with no claimed exact supplier palette match. Nominal bead presets are estimates. Background removal removes matching pixels everywhere, including interior details. Source image symbols and printed charts are sampled as pixels, not recognized with OCR. Odd-count or multi-drop peyote, tubular work, herringbone, netting, RAW, bead crochet, fringe construction, and automatic thread paths are outside this release.

## Files

`dist/engine.js` contains pure geometry, quantization, row ordering, validation, export escaping, and connectivity analysis. `dist/samples.js` contains the sample catalog and original SVG artwork; `dist/library.js` handles search, filters, favorites, and the gallery. `dist/app.js` handles image sampling, canvas rendering, UI, local storage, and exports. `tests/engine.test.mjs` covers the engine's behavioral invariants. `.openai/hosting.json` binds the deployed Site and static directory.

## Verification

The engine suite checks cell positions and hit testing across all four layouts, transparent color reduction, correct peyote foundation/return order, alternating row directions, empty positions, connectivity, JSON validation, XML escaping, and CSV formula protection. Browser QA covers image upload, expected bead counts, live controls, painting and erasing, undo/redo, individual and row progress, palette edits and merging, all five download formats, project reopening, autosave restoration, a 390px mobile layout, and print/PDF rendering. Print pages are visually inspected after rendering.

The sample-library browser checks render all 100 SVG sources and open every sample as a populated bead pattern. They also verify alias search, persisted favorites, empty search results, replacement cancellation/confirmation, mobile layout, and preservation of white beads. Team shirts are designs inspired by team colors and do not reproduce official crests.

The Beadbuddy release keeps the original browser database and project format readable so existing projects remain available. New downloads use the `.beadbuddy.json` suffix. Phone QA checks 320, 360, 390, 430, 768, and 1280px layouts, crop cancellation and output dimensions, rotation/flip/fit, section navigation, live preview, and real touch-event pinch zoom.
