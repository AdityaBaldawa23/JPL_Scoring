import { BRAND, brandFull, brandShort } from '@cricket/shared';
import { Tournament } from '../models/index.js';

let cached = null;

/** Season of a new database: TOURNAMENT_SEASON, else the league's season from the branding config. */
const firstSeason = () => Number.parseInt(process.env.TOURNAMENT_SEASON, 10) || BRAND.season;

/** The tournament document, created with defaults on first access. */
export async function getTournament() {
  if (cached) return cached;
  let t = await Tournament.findOne({ key: 'main' }).lean();
  if (!t) {
    await Tournament.updateOne(
      { key: 'main' },
      // First boot of a NEW database only ($setOnInsert): start with the league's branding and
      // season (packages/shared/src/branding.js; TOURNAMENT_SEASON overrides the season). An existing tournament document is never changed;
      // Admin → Settings edits name, short name, season label and colours afterwards.
      {
        $setOnInsert: {
          key: 'main',
          name: process.env.TOURNAMENT_NAME || brandFull(),
          shortName: brandShort(),
          season: String(firstSeason()),
          currentSeason: firstSeason(),
          primaryColor: BRAND.primaryColor,
          accentColor: BRAND.accentColor,
        },
      },
      { upsert: true },
    );
    t = await Tournament.findOne({ key: 'main' }).lean();
  }
  cached = t;
  return t;
}

export async function updateTournament(patch) {
  const set = {};
  // Flatten nested objects so a partial update never wipes sibling fields.
  const flatten = (obj, prefix = '') => {
    for (const [k, v] of Object.entries(obj)) {
      // MVP weights are replaced as a whole (the settings form always sends the full set).
      if (!prefix && k === 'impactWeights') { set.impactWeights = v; continue; }
      if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date)) flatten(v, `${prefix}${k}.`);
      else set[`${prefix}${k}`] = v;
    }
  };
  flatten(patch);
  await getTournament();
  const t = await Tournament.findOneAndUpdate({ key: 'main' }, { $set: set }, { new: true, runValidators: true }).lean();
  cached = t;
  return t;
}

export function invalidateTournamentCache() {
  cached = null;
}

export function publicTournament(t) {
  const { _id, key, __v, ...rest } = t;
  return { id: String(_id), ...rest };
}
