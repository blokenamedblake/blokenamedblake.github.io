# b.seven homepage

Live: https://blokenamedblake.github.io/ · Edit: https://blokenamedblake.github.io/admin.html

| File | Who changes it | What it is |
|---|---|---|
| `site.json` | **Blake, via admin page** | Words, contact link, projects, theme. Never overwritten by code updates. |
| `js/site.js` | Code | Defaults for every setting, theme list, loader. |
| `index.html` | Code | The homepage: late-80s VHS. 3D b7 logo, spiel, Showroom on a telly, project tape shelf. Uses `site.json` contact link only. |
| `js/hero3d.js` | Code | The 3D logo and synthwave horizon, with a VHS tape shader. |
| `showroom.html` + `showroom.json` | Code (built by `showroom\build_showroom.py`) | The Showroom. Shown inside the homepage telly, or on its own. |
| `img/maude-wave.webp` | Code | Maude waving, 24 frames, rendered in Blender from her rig. |
| `flight.html` | Code | The old arcade flight homepage (v4), kept. |
| `project.html` | Code | Product page template: `/project.html?p=<slug>`. |
| `admin.html` | Code | No-code editor. Publishes `site.json` to GitHub. |
| `CMS.md` | Code | How the CMS works, and how other b.seven projects can use it. |

Colours and fonts: `/card/brand/b7-tokens.css` (card repo). See CLAUDE.md for the rules.
