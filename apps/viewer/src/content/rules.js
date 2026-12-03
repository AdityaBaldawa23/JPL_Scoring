// Official Jain Premier League Season 5 rules & regulations — the ONE place they are kept.
// Shown on the Rules & Regulations page (src/pages/Rules.jsx) of the website and Android app.
//
// THE OFFICIAL RULES HAVE NOT BEEN SUPPLIED YET. Until they are, `published` stays false and the
// page shows `pendingMessage`. Never put draft or assumed rules here: whatever is listed is shown
// to the public as official tournament policy.
//
// To publish:
//   1. Add the official rules to the sections below (in the organisers' wording). Each rule is
//      either a string, or { text, points: ['…', '…'] } for a rule with lettered sub-points.
//      Sections without rules are not shown; sections can be renamed, added or removed.
//   2. Set `published: true` and `updated` to the date of the official version (YYYY-MM-DD).
//   3. Rebuild the viewer (and the Android app). Rules are numbered automatically.

export const RULES = {
  published: false,
  updated: null, // e.g. '2026-12-20'
  intro: 'The official rules and regulations of Jain Premier League Season 5, as issued by the organisers, '
    + 'Yuva Shakti Jain Foundation.',
  pendingMessage: 'Official Jain Premier League Season 5 rules and regulations will be published shortly.',
  // Optional closing note shown under the published rules (official wording only), or null.
  footnote: null,
  sections: [
    { id: 'tournament-format', title: 'Tournament Format', rules: [] },
    { id: 'match-rules', title: 'Match Rules', rules: [] },
    { id: 'player-eligibility', title: 'Player Eligibility', rules: [] },
    { id: 'team-regulations', title: 'Team Regulations', rules: [] },
    { id: 'scoring-rules', title: 'Scoring Rules', rules: [] },
    { id: 'discipline-conduct', title: 'Discipline and Conduct', rules: [] },
    { id: 'awards-recognition', title: 'Awards and Recognition', rules: [] },
    { id: 'organiser-decisions', title: 'Organiser Decisions', rules: [] },
  ],
};
