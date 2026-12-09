# Malzareth’s Grimoire

An offline-ready spellbook and preparation tracker for D&D 3.5. Search spells, assign them to slots, and track what you’ve cast.

[Open the app](https://raskundah.github.io/Malzareth-grimoire/)

## Try it in a minute

1. Open the app in a fresh browser profile or private window to keep the demo separate from your existing save.
2. In **Spellbook**, search for **Enervation**. Open **Full spell details** to see the spell’s base level and rules.
3. Click **Prepare** and choose a free 5th-level slot. The spell still counts as 4th level; only the slot it uses has changed.
4. In **Prepared spells**, open **5th circle** and mark the copy as cast. Reload to see that it stays marked. Use **Restore** on that row to undo the cast.

## How it works

- **No build step:** plain HTML, CSS and JavaScript, hosted on GitHub Pages. The app itself has no accounts or server-side database.
- **Spell rules and preparation are separate:** the spellbook stores each spell’s base level; a prepared copy can separately record a higher slot. `slots.js` calculates wizard slot capacity. `app.js` handles preparation and tracks which copies are spent.
- **Saves stay in the browser:** `localStorage` keeps edits, preparations and presets across reloads. JSON export/import is how you back up or move a save; there’s no cross-device sync. Older saves are migrated when their recorded state matches the expected starting point.
- **Offline after the first online visit:** `sw.js` caches the app files. It tries the network first when available and falls back to the cached app. That cache is separate from your save.
- **Scope:** the app tracks spell preparation and resources. It doesn’t adjudicate play.

## Run locally

Serve the repository from its root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Use HTTP on localhost rather than opening `index.html` as a file so the service worker can run.

Run the dependency-free tests with `node --test tests/*.test.cjs`. The `.browser.cjs` scripts also exercise the app in Playwright against a running local server.
