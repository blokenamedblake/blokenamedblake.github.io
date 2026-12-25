# b.seven CMS – how it works

**Purpose:** add or update anything on the site with no code and no AI. Redesigns still need a developer.
**Audience:** Blake, and any person or AI that builds a b.seven project.

## 1. The pattern (same in every b.seven project)

| Part | Homepage repo | Tap card repo |
|---|---|---|
| Blake's content file | `site.json` | `content.js` |
| Code defaults | `js/site.js` | `config.js` |
| Merge | `B7.load()` merges `site.json` over defaults | `load.js` merges `content.js` over `config.js` |
| Editor | `/admin.html` | `/card/admin.html` |
| Look | `/card/brand/b7-tokens.css` + `data-b7-theme` | same tokens (design E) |

Rules:
1. The content file belongs to Blake. Code changes never touch it.
2. New features add defaults in the code file, plus a field in the admin page.
3. The admin page saves a draft on the device, shows a preview, then publishes one file with the GitHub API.

## 2. Publish

1. Tap **Publish**. Paste your GitHub key when asked (once per visit).
2. The key is one fine-grained token. Repositories: `card` and `blokenamedblake.github.io`. Permission: Contents read and write. Nothing else.

WARNING: The key is held in memory only, never in browser storage: every page on this site, games included, shares that storage. Keep it in a password manager. Never put it in a file, a chat or a screenshot. To revoke: GitHub → Settings → Developer settings → Personal access tokens.

NOTE: No key? Publish can copy the file and open GitHub's editor. Paste, then Commit.

## 3. Theme (one dropdown)

`site.json` → `"theme": "arcade" | "sunrise" | "paper"`. Every page that runs `js/site.js` sets `data-b7-theme` on `<html>`, and the tokens restyle everything. New themes go in `b7-tokens.css` (THEMES section) and in `THEMES` in `js/site.js`.

## 4. Workshop tiles

Tiles live in `tiles` in `js/site.js`, keyed by id. `site.json` holds only what Blake changed, plus `tileOrder` once he moves one.

1. New tile in code: add it to `tiles` in `js/site.js` and bump its `?v=` stamp in every HTML file. It shows up even if Blake has published his own changes. Its drawing goes in `ART` in `index.html`, under the same id.
2. New tile in the admin page: **Add a tile**. Give it a picture link, or it shows the b7 logo.
3. Untick **Show on site** to hide a tile. CAUTION: hidden tiles are still in the public code.

`projects`, `hud`, `coin`, `games`, `footer` and `music` are used only by the old `flight.html` and `project.html`. They have no admin fields.

## 5. Use it in another project

1. Link the tokens and base CSS (see `card/brand/STYLE-GUIDE.md` section 9).
2. To follow the site theme, load `https://blokenamedblake.github.io/js/site.js` and call `B7.load()`.
3. For its own content, copy the pattern in section 1: a content file, a defaults file, an admin page.
