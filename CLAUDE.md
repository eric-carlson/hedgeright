# HedgeRight

Hedgerow-planning web app for Schoolhouse Vineyard Ranch (Yorkville, Mendocino County, CA; about 38.9 N). Owner: Eric Carlson.

## Files
- `index.html` (this is `hedgeright.html` in Claude chat outputs): the whole app (HTML, CSS, JS, Leaflet). Deployed with GitHub Pages.
- `worker.js` + `wrangler.toml`: Cloudflare Worker with KV for cross-device sync. Public route `GET /demo-species` returns the species JSON (about 290 KB, 194 species). Worker URL: https://hedgeright-sync.eric-carlson.workers.dev
- `tests/`: Playwright headless scripts (see tests/README.md).

## Working style
Concise and direct. No em-dashes, no hedging language, no redundant questions. Do not write a commit message unless asked; Eric batches several changes per commit.

## Verify every change
1. Syntax: extract the largest `<script>` block to `/tmp/chk.js` and run `node --check /tmp/chk.js`.
2. Run the relevant script in `tests/`. Fix test fixtures before suspecting the app (a cloned species inherits `regime`, `drainage`, `sun` from its source).
3. Test headless only proves logic; say so when something could not be exercised.

## Architecture notes
- State `S`; ranch `R()`; selection `S.sel`. Mutations go through `commit(label,fn)` (undo, dirty flag, save). Rendering: `renderPanels`, `showTab`, `drawAll`, `drawWater`.
- Coordinates: `toXY`/`toLL` convert to meters (x east, y north). Rows: `rowLines(h)`, `pointAtFt(line,ft)`, `stationInfo(h,i,ft)` (aspect, slope, seep, moisture).
- Fill pipeline: `populateHedge` -> `buildComp` (picks species per role) -> `layoutRow(h,i,fixed)` (places plants; helpers `free`, `put`, `gate`, `shadedAt`). Spacing: `spacingOf0` (default 10 ft when `spacingFt` is blank). Spreaders (`isSpreader`: ground/nurse with rad >= 4) are capped so one species cannot overrun a row.
- Candidate filtering: `candidatePool(h)`, `fillBlocked(h)`, `planExcluded`, `coastalSkipped(h,sp)`; both take the hedgerow so its own exclusions apply. Coastal-only species (`isCoastalSp`, `COASTAL_ONLY`, Island/Seaside/Catalina names) never go into inland hedgerows.
- Fit: `speciesFit` scores 0..1 (seep penalty for dry-site species in pond seep zone, aspect/slope penalty for sun/shade species). `FIT_GATE` 0.2 is the hard floor, `FIT_PREF` 0.4 is what auto-fill aims for.
- Shade: `shadeFrac(h,i,ft,sp,year,plantsByRow)` projects tree/shrub shadows for July sun at 10/12/14/16 h (`sunAt`); species with `tol==='shade'` are placed only where the shaded share is at least `SHADE_NEED` (0.5) using year `SHADE_YEAR` (5) crowns. Aspect, soil and heat are not in it yet.
- Stock: `shopLines`, `shortOnStock`, `stockLeft`; shortages keep the in-stock part, swap the rest to a fitting substitute (`swapCandidates`, `swapPartial`), else trim non-trees, else flag.
- Baskets (ground-squirrel protection): `BASKET_RULES`, `basketRule()`, `needsBasket(sp)`, `basketBom(hs)`; costs appear in the cost sheet "Planting supplies" and the report, by container size.
- Ponds: water node `kind==='pond'` with `poly`, `polyOrig`, `polyEdited`; outline editing via `drawPondEdit`, `pondPolyEdit`, `pondPolyReset`.
- Nursery update: `sgUpdateAll` lists species not at the nursery and failures in a details dialog.

## Species data fields
`coastal`, `northBay`, `origin`, `tol`, `sun`, `moisture`, `drainage`, `regime` (perm/reduce/wean), `story`, `rad`, `ht`, `spacingFt`, `cast`, `goals`, `containers[{container,price,stock}]`. A `wean` species in a permanent-irrigation row needs natural ground wetness >= `GROUND_WET` (0.48) or it is not placed.

## Open items
- Controller name/amp field on the solar panel (Eric uses a Renogy Rover).
- Optional "fill by trailer" option (Eric leaned away from it).
- Make the non-North-Bay exclusion automatic with a per-hedgerow Allow toggle and a penalty for unknown values.
- Plant-protection choice (cylinders vs baskets); the ranch has ground squirrels, not gophers, so more species need protection than the database flags.
- Giant chain fern: set `spacingFt` to 4 to 5 ft; fold aspect, soil and heat into the shade gate and add a log note that shade arrives as crowns grow.
