# Git training in Slidev

Run these commands from the repository root using the Node version in `.node-version`.

```sh
npm ci
npm run dev
```

Open the URL printed by Slidev. Its MCP endpoint is available at `/__mcp`.
Run `npm run build` to generate the static site in `dist/`.

Each push to `gh-pages` builds and publishes the [presentation](https://agross.github.io/git-reveal/)
through GitHub Actions. Run `npm run build -- --base /git-reveal/` to reproduce
the Pages build locally.

Both commands render each `.gv` file under `public/images/` to a sibling `.svg`.
The pinned `@viz-js/viz` package includes Graphviz 16.1.0. The renderer restores
fractional SVG viewBoxes and the original baselines of single-run Courier table
rows. Check table labels, branch labels and arrow routing when upgrading.
The dev server watches for changes to the sources.
Run `npm run graphviz` to regenerate the diagrams without starting Slidev.
Edit the `.gv` files and commit the corresponding SVG changes alongside them.

Left and right select topics. Up and down move inside a topic. Space steps through
every slide. Press O for the grid. Click a Git version badge to switch commands.

The deck uses the [Slidev PR #2941](https://github.com/slidevjs/slidev/pull/2941)
preview at commit `5710ec5982dc7a453091e2e77873de223fc7fa7c` for 2D navigation.
Keep the CLI, client, parser and types on the same revision when updating.

Slidev loads Lato and News Cycle from Google Fonts, requiring internet access
when the fonts are not cached.

The opening slide loads the xkcd comic and
Reddit image directly from their original sites. The credits reuse the online comic.
Embedded tweets need internet access and retain their original text and links
when the widget script is unavailable.
