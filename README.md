# Gullak

A kids' banking homepage (ages 10–17) built with React, Vite and MUI from the team's Figma design.

- Responsive homepage: hero, ways to save, how it works, get started (open a Gullak, investment, loan and sign-in forms), learn map, money around the world (live rates), badges, savings calculator and rules.
- Every form validates on the client and shows a summary of what to fix.
- Contact Us opens in a dialog (full screen on phones).
- There is no backend yet: submissions are saved in the browser's localStorage.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a production build in `dist/`. Pushing to `main` publishes the site to GitHub Pages (see `.github/workflows/pages.yml`).

Live rates: Frankfurter (ECB data).
