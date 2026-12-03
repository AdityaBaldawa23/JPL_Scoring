import { ORGANISERS, brandShort } from '@cricket/shared';
import { RULES } from '../content/rules.js';
import { Card, InfoPageHeader } from '../components/ui.jsx';

// Content lives in src/content/rules.js. Until the official rules are published there, this page
// shows only the "will be published shortly" notice — never placeholder rules.

const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

function Pending() {
  const organiser = ORGANISERS[0];
  return (
    <Card className="px-6 py-10 text-center sm:py-12">
      <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />
        </svg>
      </span>
      <p className="text-base font-semibold text-slate-900">Coming soon</p>
      <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-slate-600">{RULES.pendingMessage}</p>
      {organiser && <p className="mt-5 text-xs text-slate-400">Organised by {organiser.name}</p>}
    </Card>
  );
}

function Rule({ number, rule }) {
  const text = typeof rule === 'string' ? rule : rule.text;
  const points = typeof rule === 'string' ? [] : rule.points || [];
  return (
    <li className="flex gap-3 py-2.5">
      <span className="w-9 shrink-0 pt-px text-sm font-semibold text-brand tnum">{number}</span>
      <div className="min-w-0 text-[15px] leading-relaxed text-slate-700">
        <p>{text}</p>
        {points.length > 0 && (
          <ol className="mt-1.5 list-[lower-alpha] space-y-1 pl-5 marker:text-slate-400">
            {points.map((pt, i) => <li key={i}>{pt}</li>)}
          </ol>
        )}
      </div>
    </li>
  );
}

function Published({ sections }) {
  return (
    <>
      {sections.length > 1 && (
        <nav aria-label="Sections" className="mb-4 flex flex-wrap gap-1.5">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">
              {i + 1}. {s.title}
            </a>
          ))}
        </nav>
      )}
      <div className="space-y-4">
        {sections.map((s, i) => (
          <Card key={s.id} id={s.id} className="scroll-mt-32 p-4 sm:p-5">
            <h2 className="flex items-baseline gap-2 border-b border-slate-100 pb-2 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              <span className="text-brand tnum">{i + 1}.</span>{s.title}
            </h2>
            <ol className="divide-y divide-slate-100">
              {s.rules.map((r, j) => <Rule key={j} number={`${i + 1}.${j + 1}`} rule={r} />)}
            </ol>
          </Card>
        ))}
      </div>
      {RULES.footnote && <p className="mt-4 text-sm italic text-slate-500">{RULES.footnote}</p>}
    </>
  );
}

export default function Rules() {
  const sections = RULES.sections.filter((s) => s.rules?.length);
  const published = RULES.published && sections.length > 0;
  return (
    <div className="mx-auto max-w-3xl">
      <InfoPageHeader eyebrow={brandShort()} title="Rules & Regulations">
        {RULES.intro}
      </InfoPageHeader>
      {published && RULES.updated && <p className="-mt-3 mb-4 text-xs text-slate-500">Official version of {formatDate(RULES.updated)}</p>}
      {published ? <Published sections={sections} /> : <Pending />}
    </div>
  );
}
