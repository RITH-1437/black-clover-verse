# Black Clover Verse

An interactive encyclopedia of **Black Clover**, part of the Anime Verse family:
<https://rith-1437.github.io/black-clover-verse/>

Every Magic Knight, royal, elf, devil and spirit, with the nine squads of the
Clover Kingdom, the magic attributes they wield, the grimoires that chose them,
a relationship map and the story timeline. Anime-safe by default (episodes
1-170); manga-only records stay sealed until the spoiler switch is turned on.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Hero, live totals, featured characters, story arcs |
| `html/archive.html` | Search, filter, sort and paginate every record |
| `html/captains.html` | Ranked table of the Wizard King, captains and knights |
| `html/magic.html` | Magic attributes by classification, with their users |
| `html/grimoires.html` | Gallery of three, four and five-leaf grimoires |
| `html/compare.html` | Two characters side by side |
| `html/network.html` | Relationship flow for any character, squad or devil |
| `html/timeline.html` | Arcs and events, with manga events sealed |

## How it is built

The site is data-driven and shared with the other Anime Verse encyclopedias:

- `js/config.js` — universe settings: types, ranks, relations, fields, facets,
  archive tabs, roster columns, explorers, navigation and home sections.
- `js/data/characters.js` — characters, with `rank`, `orgs`, `grimoire` and bios.
- `js/data/world.js` — magic, devils, spirits, squads/factions, arcs, links,
  timeline.
- `js/engine/*` — the shared engine (do not fork per universe).
- `css/engine.css` — shared layout; `css/theme.css` — Black Clover's palette,
  hero crest and motion.
- `tools/site.json` — page list, hero markup, fonts and metadata.
- `tools/build_pages.py` — writes the HTML pages from `site.json`.
- `tools/build_media_index.py` — indexes artwork in `assets/`.
- `tools/check_site.py` — link, `data-root` and media checks.

Build after editing data or the theme:

```bash
node scripts/build.mjs        # regenerates css/*.min.css and js/**/*.min.js
python tools/build_pages.py   # regenerates index.html and html/*.html
python tools/check_site.py    # exits non-zero on any problem
```

## Adding a character

1. Add a record to `js/data/characters.js` with a unique `id`.
2. Give it `orgs` (for example `["sq-black-bulls", "kg-clover"]`), a `rank`
   (`wizard-king`, `captain`, `vice-captain` or `knight`) and a `grimoire`.
3. Add links and timeline ids in `js/data/world.js` if it needs connections.
4. Run the three build commands above.

`tools/check_site.py` and the engine's own `V.validate()` (console warning)
catch unknown ids, ranks and arcs.

## Artwork

`assets/` is empty by default: records fall back to a generated sigil. Drop an
image named after a record id into `assets/characters/`, `assets/magic/`,
`assets/devils/`, `assets/spirits/` or `assets/squads/`, then rerun
`python tools/build_media_index.py`.

## Notes

- Static HTML/CSS/JS, no runtime dependencies. GitHub Pages serves the repo
  root, so `.nojekyll` is not required.
- Black Clover is the property of Yūki Tabata, Shueisha and Studio Pierrot.
  This is a non-commercial fan reference.
