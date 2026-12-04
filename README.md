# Little Witch in the Woods: Potion & Candy Recipe Finder

Static page. A single filterable, sortable, searchable table of every potion and candy recipe variant: type, region, ingredients, Processing & Brewing steps (Extractor/Roaster/Mixer, fire stage, stir direction), and how the recipe unlocks. Filter by type, region, or a specific ingredient to find every recipe that uses it, or search by name.

## Data

Parsed from `../source_bloxodes.html` (page 1, Potions) and `../source_bloxodes_page2.html` (page 2, Candies) — both bloxodes.com, "All 76 Potions and Candies in Little Witch in the Woods", https://bloxodes.com/wiki/little-witch-in-the-woods/potions-and-candies, fetched 2026-12-03; page itself says "Updated on November 1, 2026" — via `../parse.py` into `../parsed.json`, then embedded in `data.js` by `../gen_data_js.py`.

74 named potions/candies, 76 recipe variants (Sunlight Potion is the one recipe with a separate formula per region: Green Forest, Cloud Valley, Starlit Cave). Zero parse anomalies. Two source gaps preserved as-is rather than guessed: Polaris Potion lists no ingredients in the source ("-") and is stored as an empty array; several variants (e.g. MSG Potion, Weakness Potion, Colorful Potion, Inflation Potion) have no "How to Unlock the Recipe" text in the source and are stored as `null`, not a fabricated unlock condition.

The orchestrator-fetched `../source_bloxodes.html` only covered page 1 (the 34 Potions); the site paginates Candies onto page 2. `../source_bloxodes_page2.html` was fetched directly (curl, an allowed rail) from the page's own `page/2` link to cover the 42 Candies, so the product reflects the full 76-item collection rather than potions only.

## Files

- `index.html` — the page
- `data.js` — the 76 recipe variants' data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source. Verify in game.
