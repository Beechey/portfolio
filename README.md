# mattbeechey.com

Personal site for Dr Matthew Beechey, lead AI engineer at Carnelian Technologies. Next.js App Router, statically prerendered, deployed on Vercel.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
```

The contact form is a server action using [Resend](https://resend.com) and needs
`RESEND_API_KEY` in the environment. Everything else is static.

```bash
npm test
```

## Editing content

**Almost all copy lives in [`lib/content.ts`](lib/content.ts)**: bio, projects,
papers, career, education and toolkit are data, not markup. Section headings and
the text around the interactive figures sit in their components.

## Design

Scrolling drives almost everything. Colours come from the circuit board (gold pads,
blue solder mask, night for its heat map), then each project panel has its own.
One typeface, Anek Latin, whose width axis stretches names as they arrive. Tokens
and all motion are in [`app/globals.css`](app/globals.css).

- **The opening story** ([`components/BoardStory.tsx`](components/BoardStory.tsx))
  turns scroll into a stage from 0 to 3. [`lib/board-scene.ts`](lib/board-scene.ts)
  draws it with three.js: whole, apart, hot, then a graph. It only renders while
  something is moving.
- **Project panels** ([`components/Panels.tsx`](components/Panels.tsx)) set `--t` on
  each panel, and the stylesheet does the rest.
- **The research figure** ([`components/DoubtFigure.tsx`](components/DoubtFigure.tsx))
  runs on a seeded sample in [`lib/evidence.ts`](lib/evidence.ts).

With reduced motion nothing is pinned or animated: the copy stacks and every panel
shows its finished state.

### Where the board comes from

RoyalBlue54L Feather by Lord's Boards (CERN-OHL-P v2, so keep the credit), from
Kestrel's `crates/app/example`.

- `public/board.glb`: `kicad-cli pcb export glb` with tracks, pads, silkscreen and
  solder mask, then split into one node per part and per layer (`layer3` to
  `layer7`, `copper-top`, `copper-bottom`, `vias`), simplified and compressed with
  glTF Transform. Millimetres, centred on the board.
- `public/board-heat-map.webp`: Kestrel's own heat render, flattened to a top view
  using the four mounting holes.
- `lib/board-graph.json`: which parts share a net, and where each floats in the graph.

## Case sensitivity

macOS is case-insensitive; Vercel builds on Linux. If you rename a component's
casing, use `git mv --force` so the change actually lands in the index — an
import of `@/components/Contact` against a tracked `contact.tsx` builds locally
and fails in CI.
