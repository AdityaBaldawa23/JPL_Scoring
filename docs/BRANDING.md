# Branding — Jain Premier League Season 5 (JPL 5)

| | |
|---|---|
| League | Jain Premier League — Season 5 (JPL 5) |
| Title sponsor | Sanjay Ghodawat Group |
| Organiser | Yuva Shakti Jain Foundation |

## Where it comes from

| What | Where |
|---|---|
| Official logos, exactly as supplied | `branding/jpl5-logo-source.png`, `branding/partners/*-source.*` |
| Name, short name, season, colours, launch colour, studio credit | `packages/shared/src/branding.js` (`BRAND`) — read by the viewer, Android app, admin console, LED, the viewer's `index.html` (via a small Vite plugin) and the server's first-boot tournament defaults |
| Sponsors and organisers | `packages/shared/src/partners.js` — read by the launch loader and the Sponsors page |
| Rules & Regulations | `apps/viewer/src/content/rules.js` — read by the Rules & Regulations page |
| Every generated image | `python branding/generate.py` (needs Pillow) |

The logos are never redrawn or recoloured. The generator only crops the JPL logo from its white
margin, makes the white area outside the artwork transparent (so it sits on dark screens) and
resizes it with the aspect ratio kept. Partner logos are only trimmed to their artwork (the
sponsor's supplied tile has a thin outer frame, which is left out) and resized; they keep their
white background and are always shown on a white tile.

The JPL 5 logo is **wide** (about 1.8 : 1): it is sized by height with `width: auto` everywhere
(`BRAND.logoAspect` gives the ratio for `width`/`height` attributes).

Generated files (committed — the build does not need Python):

| File | Used for |
|---|---|
| `apps/*/public/brand/jpl5-logo.webp` (720 px wide) | launch loader, admin login, LED idle screen |
| `apps/*/public/brand/jpl5-logo-small.webp` (240 px wide) | headers (viewer, admin, LED scoreboard) |
| `apps/*/public/favicon-32.png` | browser tab icons |
| `apps/viewer/public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | PWA / home-screen icons (`manifest.webmanifest`) |
| `apps/viewer/public/partners/*.webp` | sponsor / organiser logos (loader, Sponsors page) |
| `apps/viewer/assets/icon-*.png`, `splash*.png` | sources for the Android launcher icons and splash screen |

The wide logo is small at favicon size (32 px). If the designers supply a square icon mark, add it
to `generate.py` for the favicons and app icons.

## Changing a logo

1. Replace the source file in `branding/` (keep the white background).
2. `python branding/generate.py`
3. Android: `cd apps/viewer && npx capacitor-assets generate --android --iconBackgroundColor '#ffffff' --splashBackgroundColor '#0b0b0b' --splashBackgroundColorDark '#0b0b0b'`,
   then rebuild the APK (`npm run android:release -w apps/viewer`).
4. `npm run build`. Installed PWAs pick up the new shell because the service-worker cache name
   changes with each branding release (`apps/viewer/public/sw.js`, `SHELL`).

A logo URL set in **Admin → Settings → Logo URL** overrides the bundled header logo in the viewer.

## Colours

`BRAND.primaryColor` (maroon `#7a1426`) and `BRAND.accentColor` (gold `#e0a10b`) come from the logo.
They are the default theme of the viewer and admin console, and a **new** database's tournament
starts with them. The viewer then uses the tournament's colours from **Admin → Settings**, so a
database created before this branding keeps its own colours until they are changed there.

## Tournament name and season (server)

On the first start against a new database the server creates the tournament with
`TOURNAMENT_NAME` (default "Jain Premier League Season 5"), short name "JPL 5", season label "5",
`currentSeason` = `TOURNAMENT_SEASON` (default 5) and the JPL colours. An existing tournament
document is never changed by this. `currentSeason` decides which categories are this season's and
which seasons can be imported as history (only earlier ones), so set it before any data is entered.

## Launch loader

`apps/viewer/index.html` (`#boot`) + `public/boot.css` + `src/lib/boot.js`. On the dark launch
background (`BRAND.launchBackground`, the same as the Android splash):

```
[ Title sponsor ]   [ Organiser ]      ← partners with `loader: true`, equal white tiles
           — PRESENTS —
         [ JPL 5 logo ]                ← focal point
      Jain Premier League
           SEASON 5
        ─── progress ───
            LOADING…
                              by iKRA Studios
```

The partner row is generated from `partners.js` at build time (no sponsor is hard-coded in the
HTML). Short fade / scale-in entrance only. It shows on launch only (web, PWA and Android — after
the native splash), for at least 2 s and until the tournament information is available, at most
10 s; never on in-app navigation. Respects reduced motion. No inline script (the server's
Content-Security-Policy forbids it).

## Sponsors page (`/sponsors`)

Linked from the header of every viewer page ("Sponsors") and the footer. The top tier (title
sponsor) is a large card; other designations are grouped in a compact grid in the order of
`DESIGNATIONS`; the organiser is shown separately. To add a sponsor, put its official logo in
`apps/viewer/public/partners/` and add an entry to `SPONSORS` — nothing else changes. Set
`loader: true` only for partners that should also appear on the launch loader.

## Rules & Regulations page (`/rules`)

Linked next to Sponsors. **The official rules have not been supplied yet**: `published` is `false`
and the page shows "Official Jain Premier League Season 5 rules and regulations will be published
shortly." To publish, add the official rules to the sections in `rules.js`, set `published: true`
and `updated`, and rebuild (viewer and Android app). Sections are numbered automatically and
sections without rules are hidden. Never add draft or assumed rules — everything listed is shown
as official tournament policy.

## Studio credit (iKRA Studios)

Shown as text — "by iKRA Studios" — on the launch loader, the viewer footer, the admin login and
the LED idle screen. The studio logo has not been supplied yet: when it is, put it in
`branding/`, add it to `generate.py`, set `BRAND.studio.logo`, and show it next to the credit in
those four places (each is a single line: `index.html` `#boot`, viewer `Layout.jsx` footer,
admin `Login.jsx`, LED `main.jsx` idle screen).
