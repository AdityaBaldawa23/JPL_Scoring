// Sponsors and organisers — the ONE place they are listed. Read by the viewer's launch loader
// (apps/viewer/vite.config.js) and the Sponsors page (apps/viewer/src/pages/Sponsors.jsx).
//
// To add a sponsor: put its official logo in apps/viewer/public/partners/ (or add it to
// branding/generate.py) and add an entry below. Nothing else needs to change.
//
//   id           unique, url-safe
//   name         as the sponsor writes it
//   designation  one of DESIGNATIONS (the Sponsors page groups and orders by it)
//   logo         path inside apps/viewer/public (no leading slash), or null → the name is shown
//   url          optional website (opens in a new tab), or null
//   loader       true → also shown at the top of the launch loader (keep it to the title sponsor
//                and the organiser so the loader stays uncluttered)
//
// Only official names and logos supplied by the organisers belong here.

/** Sponsor designations, in the order the Sponsors page shows them. */
export const DESIGNATIONS = Object.freeze([
  'Title Sponsor',
  'Powered By',
  'Co-Sponsor',
  'Associate Sponsor',
  'Official Partner',
  'Supporting Partner',
]);

export const SPONSORS = Object.freeze([
  {
    id: 'sanjay-ghodawat-group',
    name: 'Sanjay Ghodawat Group',
    designation: 'Title Sponsor',
    logo: 'partners/sanjay-ghodawat-group.webp',
    url: null,
    loader: true,
  },
]);

export const ORGANISERS = Object.freeze([
  {
    id: 'yuva-shakti-jain-foundation',
    name: 'Yuva Shakti Jain Foundation',
    designation: 'Organised By',
    logo: 'partners/yuva-shakti-jain-foundation.webp',
    url: null,
    loader: true,
  },
]);

/** Sponsors grouped by designation, in DESIGNATIONS order (unknown designations last). */
export function sponsorGroups(list = SPONSORS) {
  const rank = (d) => (DESIGNATIONS.includes(d) ? DESIGNATIONS.indexOf(d) : DESIGNATIONS.length);
  const groups = new Map();
  for (const s of [...list].sort((a, b) => rank(a.designation) - rank(b.designation))) {
    if (!groups.has(s.designation)) groups.set(s.designation, []);
    groups.get(s.designation).push(s);
  }
  return [...groups].map(([designation, items]) => ({ designation, items }));
}

/** The partners shown on the launch loader: sponsors first, then organisers. */
export const loaderPartners = () => [...SPONSORS, ...ORGANISERS].filter((p) => p.loader);
