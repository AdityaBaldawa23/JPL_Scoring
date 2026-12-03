import { ORGANISERS, brandFull, brandShort, sponsorGroups } from '@cricket/shared';
import { Card, InfoPageHeader, SectionTitle } from '../components/ui.jsx';

// Sponsors and organisers come from packages/shared/src/partners.js — add entries there.

/** The partner's logo on a white tile (logos are designed on white), aspect ratio kept. */
function LogoTile({ partner, className }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl bg-white p-3 ring-1 ring-slate-200 ${className}`}>
      {partner.logo
        ? <img src={`/${partner.logo}`} alt={`${partner.name} logo`} loading="lazy" className="h-full w-full object-contain" />
        : <span className="px-1 text-center text-sm font-bold leading-tight text-slate-700">{partner.name}</span>}
    </div>
  );
}

function Name({ partner, className }) {
  if (!partner.url) return <p className={className}>{partner.name}</p>;
  return <a href={partner.url} target="_blank" rel="noopener noreferrer" className={`${className} block hover:text-brand hover:underline`}>{partner.name}</a>;
}

/** Large card: the title sponsor (and anything else in the top tier). */
function FeaturedCard({ partner }) {
  return (
    <Card className="overflow-hidden">
      <div className="h-1 bg-accent" />
      <div className="flex flex-col items-center gap-4 p-5 text-center sm:flex-row sm:text-left">
        <LogoTile partner={partner} className="h-32 w-32 sm:h-36 sm:w-36" />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand">{partner.designation}</p>
          <Name partner={partner} className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl" />
        </div>
      </div>
    </Card>
  );
}

/** Compact card for every other sponsor. */
function SponsorCard({ partner }) {
  return (
    <Card className="flex flex-col items-center p-3 text-center">
      <LogoTile partner={partner} className="h-24 w-full" />
      <p className="mt-2.5 text-[10px] font-bold uppercase tracking-widest text-brand">{partner.designation}</p>
      <Name partner={partner} className="text-sm font-semibold leading-snug text-slate-900" />
    </Card>
  );
}

/** The organiser: shown apart from the commercial sponsors. */
function OrganiserCard({ partner }) {
  return (
    <Card className="flex items-center gap-4 bg-slate-50 p-4">
      <LogoTile partner={partner} className="h-24 w-24 sm:h-28 sm:w-28" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{partner.designation}</p>
        <Name partner={partner} className="mt-0.5 text-lg font-bold tracking-tight text-slate-900" />
      </div>
    </Card>
  );
}

export default function Sponsors() {
  const groups = sponsorGroups();
  const [top, ...rest] = groups;
  return (
    <div>
      <InfoPageHeader eyebrow={brandShort()} title="Sponsors">
        The sponsors and organisers of {brandFull()}.
      </InfoPageHeader>

      <div className="space-y-7">
        {!groups.length && <p className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-6 text-center text-sm text-slate-500">Sponsors will be announced soon.</p>}

        {top && (
          <section aria-label={top.designation} className="max-w-2xl space-y-3">
            {top.items.map((p) => <FeaturedCard key={p.id} partner={p} />)}
          </section>
        )}

        {rest.map((g) => (
          <section key={g.designation} aria-labelledby={`tier-${g.designation}`}>
            <SectionTitle><span id={`tier-${g.designation}`}>{g.designation}</span></SectionTitle>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {g.items.map((p) => <SponsorCard key={p.id} partner={p} />)}
            </div>
          </section>
        ))}

        {ORGANISERS.length > 0 && (
          <section aria-labelledby="organisers">
            <SectionTitle><span id="organisers">Organiser</span></SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              {ORGANISERS.map((p) => <OrganiserCard key={p.id} partner={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
