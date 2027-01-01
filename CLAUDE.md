# CLAUDE.md: Mathematics guide

Instructions for any assistant (or person) editing this repository.

## Standing rules from the owner

1. **The last page is always the references page.** `sources.md` stays the final entry of `_data/nav.yml`. It is
   generated from `_data/sources.yml`; add a source there and its id to the `src` list of the page that uses it.
2. **The appearance selector is a paint-palette icon, icon only.** Never a label, never "Aa".
3. **Content comes first.** Every chapter has at least one live lab, a "Check yourself", a summary for a ten-year-old
   with something to try, and its sources.
4. **Nothing appears out of nowhere.** The Big Picture comes first. New terms go in `_data/glossary.yml`.
5. **Numbers are honest.** A number is computed by `assets/js/core.js`, printed by an example that ran, or cited. A lab
   that simplifies says so.
6. **Plain words** in everything new. No hype, no emoji, no small capital labels over headings.

## Build and check

```bash
bundle exec jekyll build --baseurl /math       # LC_ALL=C.UTF-8
node tools/test_core.js                        # labs, quiz numbers, the Formula Board, the Big Picture, order of pages
python3 tools/check_site.py                    # structure, ids, links, sources-last, palette icon
python3 tools/run_snippets.py --check          # the 36 Python examples print what the page shows (requirements.txt)
node tools/make_maps.js                        # draw the mermaid maps again, written to _includes/maps
python3 tools/themed_figures.py                # charts from scripts/, in the colours of the theme, to _includes/figs
node tools/shoot.js http://localhost:4000/math # render every page at two widths (Playwright)
```

`make_maps.js` needs `@dagrejs/dagre`; set `DAGRE` to its folder. Run it after changing a mermaid block, otherwise the
page shows the old map.

## Layout

- One idea carries the guide: string art. Straight threads between nails make curves, small rules make large shapes.
- Pages are Markdown with front matter: `title, dek, ten, try, mins, quiz, src`. The layout adds everything else.
- Formulas are written as on GitHub (`` $`…`$ `` and ```` ```math ````), so that the chapters read well there too.
  `_includes/body.html` turns them into MathJax, and puts in the maps and the figures.
- The circle on chapter n is its times table: 144 nails, nail k tied to nail (n + 1) × k. `k` in `_data/nav.yml`.
- `_data/board.yml` is the Formula Board. Each id has a drawing in `assets/js/board.js`, computed from the formula.
- `assets/js/figs.js`: labs of chapters 1 to 18 and helpers (`V.K`, `V.ring`, `V.tone`); `figs2.js`: chapters 19 to 36 and
  A3. The arithmetic is in `core.js`. `labs.md` lists every lab; add a new one there too.
- `assets/js/bigpic.js`: eighteen pictures of one string. `home.js`: the string on the home page.
- `assets/js/viz.js`, `kit.js`, `assets/css/kit.css` are shared with sibling guides (`kit.js` also skips `.tex` here).
  `site.css` is this guide's identity: felt, nails and thread, Besley and Crimson Pro. `warmth.js` is shared byte for byte.
- File names are URLs. Keep them.

## Footer bar and search tags

- `assets/js/footbar.js` adds Star, Bookmark, Share, Cite and the visitor count after the feedback link. The file is the same
  in every guide: change it everywhere at once.
- `_includes/seo.html` writes the canonical address, preview card and citation tags. The preview picture is
  `assets/social.png` (1200 × 630, a screenshot of the home page): retake it after a redesign.

## Step-by-step walkthroughs

- `<details class="walk" id="walk-ID" data-walk="PACK/ID"><summary>Title</summary></details>` on one line, with a blank line on both sides. It is always
  closed at first. Opened, it lists every step with its formula and variables, then runs the same steps on real tensors: each formula is
  drawn with the tensors in the places of their names, and large tensors as a stack of channels.
- `assets/js/walk.js` is the engine and explains the format at the top; `assets/css/walk.css` its look. Packs here: `walk-calib.js`, `walk-kd.js`, `walk-lm.js`, `walk-media.js`, `walk-ml.js`, `walk-net.js`, `walk-prune.js`, `walk-qat.js`, `walk-rl.js`, `walk-sys.js`, `walk-train.js`.
  Engine, style, packs and `tools/test_walks.js` are the same files in every guide: change them everywhere at once.
- `node tools/test_walks.js` runs every walkthrough with every setting. Numbers are computed in the page, never typed.

## Languages

- The chapters are written in English only. `assets/js/i18n.js` shows them in Chinese, block by block, from the generated dictionaries in
  `i18n/zh/`. It is the same file in every guide: change it everywhere at once. Never edit a dictionary by hand.
- After an edit the changed paragraph shows in English until the dictionaries are made again. How:
  `scripts/guides-i18n/README.md` in `divine-benevolence.github.io`.
- `translate="no"` on an element keeps it, and all inside it, in English.
