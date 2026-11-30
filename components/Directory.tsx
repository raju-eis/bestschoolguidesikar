'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import SchoolCard from '@/components/SchoolCard';
import { directoryOrder, type School } from '@/lib/data';

type Filters = { board: string[]; area: string[]; type: string[]; fees: string[] };
type FilterName = keyof Filters;

const EMPTY: Filters = { board: [], area: [], type: [], fees: [] };

const GROUPS: { name: FilterName; title: string; options: [string, string][] }[] = [
  { name: 'board', title: 'Board', options: [['CBSE', 'CBSE'], ['RBSE', 'RBSE'], ['ICSE', 'ICSE'], ['Cambridge', 'Cambridge']] },
  {
    name: 'area',
    title: 'Area',
    options: [['Piprali Road', 'Piprali Road'], ['Palwas Road', 'Palwas Road'], ['Sanwali Circle', 'Sanwali Circle'], ['Chandpura', 'Chandpura']],
  },
  { name: 'type', title: 'School type', options: [['day', 'Day school'], ['boarding', 'Day boarding'], ['residential', 'Residential']] },
  { name: 'fees', title: 'Fee information', options: [['published', 'Published reference'], ['contact', 'Contact school']] },
];

const QUICK: [FilterName, string, string][] = [
  ['board', 'CBSE', 'CBSE'],
  ['board', 'RBSE', 'RBSE'],
  ['type', 'boarding', 'Boarding'],
  ['fees', 'published', 'Published fee reference'],
];

function matches(school: School, term: string, f: Filters) {
  const type = school.type.toLowerCase();
  const haystack =
    `${school.name} ${school.board} ${school.area} ${school.address} ${school.type} ${type.includes('residential') ? 'boarding' : ''}`.toLowerCase();
  return (
    (!term || haystack.includes(term)) &&
    (!f.board.length || f.board.some((board) => school.board.includes(board))) &&
    (!f.area.length || f.area.includes(school.area)) &&
    (!f.type.length || f.type.some((t) => type.includes(t) || (t === 'boarding' && type.includes('residential')))) &&
    (!f.fees.length || f.fees.includes(school.feeStatus))
  );
}

/** Applies ?q= after hydration; isolated in Suspense so the rest of the directory stays server-rendered. */
function QueryParam({ onQuery }: { onQuery: (q: string) => void }) {
  const q = useSearchParams().get('q');
  // Runs only when q changes, so typed text survives; a removed ?q= clears the search.
  useEffect(() => {
    onQuery(q ?? '');
  }, [q, onQuery]);
  return null;
}

export default function Directory({ schools }: { schools: School[] }) {
  const [term, setTerm] = useState('');
  const [sort, setSort] = useState('popular');
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggle = (name: FilterName, value: string) =>
    setFilters((f) => ({
      ...f,
      [name]: f[name].includes(value) ? f[name].filter((v) => v !== value) : [...f[name], value],
    }));

  const needle = term.trim().toLowerCase();
  const result = directoryOrder(
    schools.filter((s) => matches(s, needle, filters)),
    sort,
  );

  return (
    <>
      <Suspense fallback={null}>
        <QueryParam onQuery={setTerm} />
      </Suspense>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Verified local directory</span>
          <h1>Find schools in Sikar</h1>
          <p className="lede">
            Search 20 Google Maps listings, then open profiles built from official school sources. Euro International
            School remains pinned first.
          </p>
          <div className="search-box" role="search">
            <label className="hidden" htmlFor="directory-search">
              Search school name, board or locality
            </label>
            <input
              ref={inputRef}
              id="directory-search"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search school name, board or locality"
              aria-controls="school-results"
            />
            <button className="button" type="button" onClick={() => inputRef.current?.focus()}>
              Search
            </button>
          </div>
          <div className="chips">
            {QUICK.map(([name, value, label]) => (
              <button
                key={`${name}:${value}`}
                className="chip"
                type="button"
                aria-pressed={filters[name].includes(value)}
                onClick={() => toggle(name, value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container directory-layout">
          <form
            className="filters"
            aria-labelledby="filters-title"
            onSubmit={(e) => e.preventDefault()}
          >
            <h2 id="filters-title">Refine results</h2>
            {GROUPS.map((group) => (
              <fieldset key={group.name} className="filter-group">
                <legend>
                  <strong>{group.title}</strong>
                </legend>
                {group.options.map(([value, label]) => (
                  <label key={value} className="check">
                    <input
                      type="checkbox"
                      name={group.name}
                      value={value}
                      checked={filters[group.name].includes(value)}
                      onChange={() => toggle(group.name, value)}
                    />{' '}
                    {label}
                  </label>
                ))}
              </fieldset>
            ))}
            <button className="button" type="submit">
              Apply filters
            </button>
            <button
              className="button"
              type="button"
              onClick={() => {
                setFilters(EMPTY);
                setTerm('');
              }}
            >
              Clear filters
            </button>
          </form>
          <div className="results">
            <div className="results-head">
              <div>
                <span className="eyebrow">Directory results</span>
                <h2 aria-live="polite">{result.length} schools</h2>
              </div>
              <label>
                Sort{' '}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="popular">Most reviewed</option>
                  <option value="rating">Highest rated</option>
                  <option value="name">Name A to Z</option>
                </select>
              </label>
            </div>
            <div className="results-list" id="school-results">
              {result.length ? (
                result.map((school) => <SchoolCard key={school.id} school={school} />)
              ) : (
                <div className="empty-state">
                  <h3>No schools match these filters</h3>
                  <p>Clear one or more filters and try again.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
