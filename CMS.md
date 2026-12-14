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

## 2. Publish (one-tap)

1. Open the admin page. Tap **⚙ GitHub**.
2. Make one fine-grained token. Repositories: `card` and `blokenamedblake.github.io`. Permission: Contents read and write. Nothing else.
3. Paste it. Tap **Save**. Both admin pages on this device now publish in one tap.

WARNING: The token stays only in that browser (localStorage). Never put it in a file, a chat or a screenshot. To revoke: GitHub → Settings → Developer settings → Personal access tokens.

NOTE: Without a token, Publish copies the file and opens GitHub's editor. Paste, then Commit.

## 3. Theme (one dropdown)

`site.json` → `"theme": "arcade" | "sunrise" | "paper"`. Every page that runs `js/site.js` sets `data-b7-theme` on `<html>`, and the tokens restyle everything. New themes go in `b7-tokens.css` (THEMES section) and in `THEMES` in `js/site.js`.

## 4. Projects (product pages)

Each item in `projects` gets `/project.html?p=<slug>`: CRT hero (image, video, or an embedded page such as a three.js demo), name, pitch, status, About, Power-ups (features), Play (buttons). It also shows in the homepage SELECT GAME menu. Untick **Show on site** to hide it.

## 5. Use it in another project

1. Link the tokens and base CSS (see `card/brand/STYLE-GUIDE.md` section 9).
2. To follow the site theme, load `https://blokenamedblake.github.io/js/site.js` and call `B7.load()`.
3. For its own content, copy the pattern in section 1: a content file, a defaults file, an admin page.
