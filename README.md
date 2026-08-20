# GroApp Accounting Prototype Q — v20 Full Package

Multi-file version generated from the reviewed single-file v20 prototype.

## Open

Open `index.html` directly in a browser. If the browser restricts local files, run a static server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html` — application entry point
- `css/` — prototype styles
- `js/data.js` — complete prototype datasets, navigation metadata, roles, flows, and state configuration
- `js/icons.js` — icon definitions
- `js/app.js` — interactions and business-state simulation
- `js/screens.js` — sidebar/header renderers
- `js/screen-data.js` — screen HTML registry used by the running prototype
- `screens/` — 19 individual screen fragments for review/reference

The multi-file package preserves the same data and behavior as `GroApp-Accounting-Prototype-Q-v20-single.html`.
