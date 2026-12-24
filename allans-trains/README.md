# Allan's Railway – v3.2

A model railway you can run from an armchair. Runs in Safari on an iPad. No app, no account. After the first visit it keeps a full copy (about 7 MB), so it opens with no internet. Leave it open for a minute the first time.

**Play:** https://blokenamedblake.github.io/allans-trains/

## What it does

- A large HO-style layout on a baseboard: double-track main line, a branch line, a tunnel, a truss bridge, a roundhouse and turntable, Goulburn station, sheep paddocks and a giant merino.
- 16 real NSW engines, steam to XPT. The rare and expensive ones are included (AD60 Garratt, C38 streamliner, C36, D59).
- Up to 9 trains at once. Automatic signals and safety braking: trains never collide.
- Each train can run on **Auto driver** (stops at the station, whistles, departs) or be driven by hand.
- Sound is made live in the browser: exhaust beats timed to the driving wheels, whistles, Alco and EMD engines, air pumps, safety valves, rail-joint clicks.
- Saves the layout on the device.

## Controls

| Do this | How |
|---|---|
| Pick a train | Tap its card at the bottom, or tap the train. From Whole layout, this takes you to it (Follow train) |
| Go / slow down | Slide the gold lever up or down |
| Stop | Press STOP |
| Whistle or horn | Hold the Whistle button |
| Let it drive itself | Press Auto driver |
| Add a train | Press + Add a train, pick an engine, press Put it on the layout |
| Look around | Drag one finger to turn, pinch to zoom, two fingers to move |
| Views | Whole layout, Follow train, Trackside, Driver's view |

## Files

| Path | What |
|---|---|
| `index.html`, `style.css` | Page and look |
| `game.js` | Built game (do not edit; built from `src/`) |
| `src/roster.js` | Engines: numbers, colours, sizes, sounds, model prices |
| `src/models.js` | 3D models, built from simple shapes at 1:87 |
| `src/layout.js` | Baseboard, track and scenery |
| `src/trains.js` | Driving, signals, safety braking |
| `src/audio.js` | Sound engine |
| `src/ui.js` | Buttons and screens |
| `docs/ROSTER.md` | Research on the engines and the models you can buy |
| `sw.src.js`, `sw.js` | The offline copy. Edit `sw.src.js`; `sw.js` is built |
| `sounds/` | Optional real recordings and their credits |

## Build

1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `node build.mjs`. It writes `game.js`, puts the version stamp in `index.html` and writes `sw.js`.
4. For a new version: change `VERSION` in `src/main.js` and the label in `src/ui.js`, then build. Changed a picture, model or `style.css` image? Raise its own `?v=` stamp too.

## Credits

- 3D engine: three.js (MIT licence).
- All models, scenery and synthesised sound: made for this project.
- Real recordings, if any: see `sounds/CREDITS.md`.
- Not connected with Hobbyco, the model makers, or the Goulburn Rail Heritage Centre. Names of real places and locomotives are used only to describe them.

## Versions

| Version | Date | What changed |
|---|---|---|
| v1.0 | 17 Dec 2026 | First release (was labelled v2.2) |
| v1.2 | 18 Dec 2026 | Clear driver's view, 1076 repainted from photos, NSW hobbyist touches, Z12 1210 |
| v1.3 | 18 Dec 2026 | Real model-railway look: painted backscene, static grass and tufts, clump-foliage trees, weathered track, textured buildings, figures, cars, fences. Auto-save: carries on where you left off. |
| v1.4 | 18 Dec 2026 | Layout picker: NSW (Goulburn), VIC (Princes Bridge to the Dandenongs), SA (Old Ghan, Farina), TAS (Hobart and the West Coast). Historic engines for each state. Each layout keeps its own save. |
| v1.5 | 18 Dec 2026 | Model realism: soft shadows, satin paint, light weathering, rivets, handrails and pipework on every engine. Detailed 1076: real spoked wheels with balance weights, fluted coupling rods, springs, brake blocks, Westinghouse pump, steps, coal, cab interior. Fixed 1076 tank sides showing white in v1.4. |
| v1.6 | 18 Dec 2026 | Whistle twice as loud; engine noise dips while it blows. Test switch (Help screen): 1076 as Standard (code) or Blender model (models/1076.glb, 334 KB, built by blender/build_1076.py). Both 1076 models now have inside cylinders, as on the real engine. |
| v1.7 | 18 Dec 2026 | Fix: Change layout on the start screen opened the picker behind it. 6029 Garratt: boiler cradle now runs over both engine units on pivots, so it reads as one engine. |
| v1.8 | 18 Dec 2026 | Tunnels: stone portals with arch, keystone, pilasters and wing walls; hill blends into sloped cuttings. Blender models are now the default (Help screen can switch back). New Blender models for 3801, 4488 and 6029 (blender/build_engines.py). |
| v1.9 | 18 Dec 2026 | Blender models for every engine (blender/build_roster.py, sizes from blender/roster.json via dump_roster.mjs). Each layout downloads only its own engines; an engine added from the shed fetches its model first. |
| v1.10 | 21 Dec 2026 | Whistles and horns level-matched (sounds/manifest.json gains) and louder, with a limiter; engines dip more while they blow. Engine shed: choose Main line or Inner loop (greyed while in use). | Title card: Cycles render of the Blender 1076 (title-1076.jpg). 6029 reshaped to match photos: bigger, higher boiler; rounded front tank with top headlight and cream number. Scenery: lacy gum foliage (alpha), more clumps and branches, more grass tufts, warmer light. Start tap goes full screen in a browser tab; manifest landscape; portrait shows 'Turn the iPad sideways'.
| v2.0 | 21 Dec 2026 | Christmas release: v1.10 signed off on the iPad and published as v2.0 (version label and cache stamps only). |
| v3.0 | 24 Dec 2026 | Trains cannot collide (automatic emergency stop). New trees, track, sky and train room. Day, evening and night. Jobs, a logbook and a working Roundhouse. |
| v3.1 | 24 Dec 2026 | Whole layout: tap a train, its number or its card to go to that train in Follow train. |
| v3.2 | 24 Dec 2026 | 13 fixes: Auto trains no longer freeze at signals, STOP cancels Back, opens with no internet, and 10 smaller ones (CHANGES.md). |
