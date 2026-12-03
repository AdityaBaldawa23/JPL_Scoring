// Central branding. Every app (viewer, Android, admin, LED), the viewer's launch loader and the
// server's first-boot tournament defaults read it.
// Images are generated from the official logo by branding/generate.py into each app's public/brand/.

export const BRAND = Object.freeze({
  name: 'Jain Premier League',
  shortName: 'JPL',
  season: 5,
  // Paths inside each app's public folder (prefix with the app's base URL).
  // The JPL 5 logo is wide (about 1.8 : 1): size it by height with `width: auto`.
  logo: 'brand/jpl5-logo.webp', // 720 px wide: loaders, large displays
  logoSmall: 'brand/jpl5-logo-small.webp', // 240 px wide: headers
  logoAspect: 1134 / 627, // width / height of the logo artwork
  // Colours taken from the logo (maroon banner, gold "5"). The viewer and admin themes default to
  // them; a new database's tournament starts with them (Admin → Settings can change them).
  primaryColor: '#7a1426',
  accentColor: '#e0a10b',
  launchBackground: '#0b0b0b', // web loader + Android splash
  // The studio that built the app. Set `logo` to a file in public/brand/ once supplied; until then
  // the credit is shown as text.
  studio: Object.freeze({ name: 'iKRA Studios', logo: null, url: null }),
});

/** "JPL 5" */
export const brandShort = () => `${BRAND.shortName} ${BRAND.season}`;

/** "Jain Premier League Season 5" */
export const brandFull = () => `${BRAND.name} Season ${BRAND.season}`;

/** "by iKRA Studios" — the credit line used on the loader and footers. */
export const studioCredit = () => `by ${BRAND.studio.name}`;
