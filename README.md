# ECC Simulators

Interactive physics simulators for civil construction (teaching models).
The interface is in Portuguese (pt-BR); the code is in English.

> Teaching models only. Do not use for real structural design.

## Structure

```
.
├── index.html                       Home page (subject catalog)
├── css/
│   ├── base.css                     Shared: colors, typography, buttons, top bar
│   ├── home.css                     Home page / catalog
│   └── simulator.css                Simulator pages layout
├── js/
│   ├── utils.js                     Shared helpers ($, fmt)
│   ├── catalog.js                   DATA: subjects and simulators
│   └── home.js                      Renders the catalog on the home page
└── simulators/
    └── simply-supported-beam/       One folder per simulator
        ├── index.html
        ├── calc.js                  Calculation
        ├── draw.js                  SVG drawing
        └── main.js                  Page controller (events, updates)
```

No build step and no dependencies: plain HTML, CSS and JavaScript.

## Running locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Adding a simulator

1. Create `simulators/<simulator-name>/` with its own `index.html`, `calc.js`, `draw.js` and `main.js`
   (use `simply-supported-beam` as a template; shared files are referenced with `../../`).
2. Register it in `js/catalog.js`, inside the `simulators` list of the matching subject.
3. To create a new subject, copy a `{ id, acronym, name, description, simulators }` block in `js/catalog.js`.

Always use relative paths and lowercase file names, so the site works both locally and on GitHub Pages
(which is case-sensitive and may serve the site from a sub-path like `/<repo-name>/`).

## Deploying to GitHub Pages

1. Push the contents of this folder to the root of a repository (branch `main`).
2. In the repository: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch** → Branch: `main` / folder: `/ (root)` → **Save**.
4. After a minute or two the site is available at `https://<username>.github.io/<repository-name>/`.
