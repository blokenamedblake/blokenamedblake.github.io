# b.seven homepage – rules for anyone changing code

1. `site.json` belongs to Blake. Only `admin.html` writes it. **Never edit, replace or regenerate it in a code change.**
2. New settings add their defaults to `js/site.js` (DEFAULTS) only. `site.json` is merged over them, so Blake's values win and new defaults still appear. Add a matching field to `admin.html`. Workshop tiles are in DEFAULTS too (`tiles`), not in `index.html`.
3. Colours, fonts and themes come only from `/card/brand/b7-tokens.css`. No hex values in pages unless as a `var(--b7-…, fallback)`.
4. Before every push: fetch the latest `main` first (Blake may have published from admin), and never force-push.
5. Bump the `?v=` stamp on tokens, base and `js/site.js` links in every HTML file when they change.
6. Everything here is public. No phone numbers, home address, ID numbers, keys or tokens in any file. The admin key is held in memory only: never save it to localStorage, sessionStorage or a cookie.
