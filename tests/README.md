# Headless tests

Run from this folder: `npm install && npx playwright install chromium`, then `node <script>.js`.
Each script loads `../index.html` with Leaflet served locally, builds a state, exercises one feature and prints JSON plus any page errors. An empty error array `[]` at the end means no exceptions.

- pe.js, pe2.js: pond outline editing
- bk.js: gopher/squirrel basket rules and costs
- ky.js, cf.js, cf2.js: Island/Seaside/coastal exclusion paths
- sw.js: partial-stock substitution (swapPartial)
- sp.js: blackberry spreader cap
- th.js: stock-shortage handling
- up.js: "Update all from nursery" detail dialog
- fern-shade.js: sun-path shade gate for shade-needing species (the test fern must have regime "perm", not "wean")
