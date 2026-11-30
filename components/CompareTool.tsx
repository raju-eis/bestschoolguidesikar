'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { parseIds, useCompareRaw, writeIds } from '@/lib/compare';
import { DEFAULT_COMPARE_IDS, isBoarding, reviewDate, schoolPath, type School } from '@/lib/data';

const ROWS: [string, (s: School) => ReactNode][] = [
  ['Board', (s) => s.board],
  ['Classes', (s) => s.classes],
  ['Area', (s) => s.area],
  ['School type', (s) => s.type],
  [
    'Fee information',
    (s) =>
      s.feeSummary ||
      (s.feeStatus === 'published'
        ? 'Published reference, confirm current schedule'
        : 'Contact school for current schedule'),
  ],
  [
    'Hostel',
    (s) =>
      s.hostelDetail ||
      (isBoarding(s)
        ? 'Residential provision listed; confirm places and charges'
        : 'No hostel listed on the reviewed school pages'),
  ],
  [
    'Google Maps',
    (s) =>
      s.rating
        ? `${s.rating} from ${s.reviews} reviews, checked ${reviewDate(s)}`
        : 'Rating unavailable in the checked listing; open Maps',
  ],
  ['Facilities', (s) => s.facilities.slice(0, 4).join(', ')],
  ['Contact', (s) => s.phone],
  [
    'Profile',
    (s) => (
      <Link className="text-link" href={schoolPath(s)}>
        View {s.name} profile
      </Link>
    ),
  ],
];

export default function CompareTool({ schools, children }: { schools: School[]; children: ReactNode }) {
  const raw = useCompareRaw();
  const [search, setSearch] = useState('');

  // First visit: seed the same default comparison as the original site.
  useEffect(() => {
    if (raw === null) writeIds(DEFAULT_COMPARE_IDS);
  }, [raw]);

  const ids = parseIds(raw);
  const save = (next: string[]) => writeIds(next.filter((id) => schools.some((s) => s.id === id)));
  const chosen = ids.map((id) => schools.find((s) => s.id === id)).filter((s): s is School => Boolean(s));
  const term = search.toLowerCase().trim();
  const options = schools.filter((s) => `${s.name} ${s.board} ${s.area}`.toLowerCase().includes(term));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          {children}
          <div className="compare-tools">
            <label className="hidden" htmlFor="compare-search">
              Search schools to compare
            </label>
            <input
              id="compare-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search all schools to compare"
            />
          </div>
          <div className="compare-picker" role="group" aria-label="Schools to compare">
            {options.length ? (
              options.map((s) => (
                <label key={s.id} className="compare-choice">
                  <input
                    type="checkbox"
                    value={s.id}
                    checked={ids.includes(s.id)}
                    onChange={(e) => save(e.target.checked ? [...ids, s.id] : ids.filter((id) => id !== s.id))}
                  />
                  <span>{s.name}</span>
                  <small>
                    {s.board} · {s.area}
                  </small>
                </label>
              ))
            ) : (
              <p>No schools match that search.</p>
            )}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Your comparison</span>
              <h2>Same facts for every school</h2>
            </div>
            <button className="button" type="button" onClick={() => save([])}>
              Clear selection
            </button>
          </div>
          <div className="table-wrap">
            <table className="compare-table" style={{ width: `max(100%, ${180 + chosen.length * 260}px)` }}>
              {!chosen.length ? (
                <caption>
                  {raw === undefined ? 'Loading your comparison.' : 'Choose one or more schools above to start comparing.'}
                </caption>
              ) : (
                <>
                  <caption className="hidden">Side-by-side comparison of selected Sikar schools</caption>
                  <thead>
                    <tr>
                      <th scope="col">Detail</th>
                      {chosen.map((s) => (
                        <th key={s.id} scope="col">
                          {s.name}
                          <button
                            className="remove-compare"
                            type="button"
                            aria-label={`Remove ${s.name} from comparison`}
                            onClick={() => save(ids.filter((id) => id !== s.id))}
                          >
                            ×
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {chosen.map((s) => (
                          <td key={s.id}>{value(s)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
