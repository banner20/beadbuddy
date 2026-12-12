# Beadwork research and implementation decisions

Reviewed December 12, 2026. The attached martini chart is a visual reference, not a set of instructions. Its staggered horizontal rows and per-color letters informed the brick chart and symbol key; its artwork was not republished as a sample.

## What a usable bead chart needs

A bead is a physical object with shape, dimensions, hole direction, color, and finish. Woven beadwork is assembled with thread, either on a loom or off the loom. A picture's square pixels do not automatically match the positions or proportions of woven beads. A useful converter must sample into the chosen stitch geometry, limit colors to a manageable palette, identify each color with a readable symbol, count the beads, preserve empty positions, and support checking progress.

The manufacturer MIYUKI describes Delica beads as uniform cylinders, which helps them line up into precise surfaces. Its nominal 11/0 size is approximately 1.6 mm in diameter. The application's 1.6 by 1.3 mm cylinder preset is an approximate design pitch, rotated between brick and loom/peyote orientations. It is not a guaranteed finished measurement. Thread, tension, manufacturing variations, coatings, and finishing all affect the result. Screen swatches also cannot reproduce metallic, translucent, lined, or iridescent finishes reliably.

## Pattern families

| Family | Chart structure | Typical use / implementation decision |
| --- | --- | --- |
| Loom weaving | Aligned rows and columns; warp and weft thread | Supported. Good for bands and flat pictorial work. |
| Square stitch | A similar aligned arrangement, assembled off the loom | Shares the supported loom layout; thread construction differs. |
| Brick stitch | Rows offset horizontally by half a bead; beads connect to thread bridges | Supported. Useful for shaped earrings and motifs; a ladder foundation and shaping plan are still required. |
| Flat even-count peyote | Columns offset vertically; an even foundation pickup forms two stitch rows | Supported, with separate pickup passes in the word chart. |
| Odd-count peyote | A related offset arrangement, with a different edge turn | Excluded so the tool does not imply that even-count turns apply. |
| Multi-drop peyote | Two or more beads picked up per stitch | Excluded; requires grouped geometry and pickup rules. |
| Herringbone | Paired, angled beads form V structures | Researched; excluded from direct picture conversion in this release. |
| Right-angle weave (RAW) | Connected bead units around openings | Researched; needs unit-based layout and a separate thread-path model. |
| Netting | An open mesh of bead groups | Researched; requires mesh geometry and connections. |
| Tubular weaving / bead crochet | Beads arranged around a circumference, often with step-ups or spirals | Excluded; image wrapping and circumference must be modeled. |
| Fringe | Hanging strands, often added below a woven header | Excluded from automatic construction; strand order and attachment need a separate model. |
| Embroidery | Beads sewn to a backing | Excluded; placement is not constrained to these four grids. |
| Fuse beads | Round beads positioned on a pegboard | Supported as a square placement diagram; fusion instructions come from the bead maker. |

Fire Mountain Gems publishes distinct graph papers for several of these stitch structures, supporting the choice to use dedicated layouts rather than relabel one square grid.

## Markings and reading conventions

The pattern has three complementary views: the source picture, a colored/symbol chart, and a text row list. Symbols remain stable when a color is edited. Counts include only occupied cells; spare quantities are explicitly separate. The row chart states its reading direction, preserves runs of empty positions, and labels the combined first peyote pickup. Coordinates refer to visual grid rows and columns, while peyote stitch passes are separately named.

Construction and placement are separate problems. Connectivity notices identify separate bead regions, but a connected silhouette is not proof that it can be stitched in one continuous pass. Increases, decreases, internal holes, foundation placement, joins, thread length, tension, and finishing remain maker decisions. The interface and every written chart make this limit explicit.

## Sources

- [Fire Mountain Gems: printable seed-bead graph papers](https://www.firemountaingems.com/learn/categories/jewelry-medium/seed-beading/how-tos-on-seed-beading/9201-charts.html), for distinct chart families and row/count markings.
- [The Beadworkers Guild: brick and ladder stitch](https://www.beadworkersguild.com/wp-content/uploads/2021/04/Brick-ladder-stitch-1.pdf), for brick structure, foundations, and alternating working directions.
- [The Beadworkers Guild: peyote stitch](https://www.beadworkersguild.com/wp-content/uploads/2021/04/Peyote-stitch-basic-instructions-1.pdf), for foundation pickup, alternate passes, turns, and the need for separate shaping techniques. Its diagrams were checked against the implemented pickup convention.
- [MIYUKI: Delica bead shapes and sizes](https://www.miyuki-beads.co.jp/english/seedbeads/shape/delica.html), for uniform cylinder beads and nominal diameter.
- [Beadaholique: herringbone stitch](https://beadaholique.com/blogs/techniques-guides/herringbone-stitch-bead-weaving-patterns), for its paired V-shaped structure.

These resources are paraphrased. No tutorial diagrams or catalog swatches are reproduced in the application. The flower sample is drawn specifically for this project.
