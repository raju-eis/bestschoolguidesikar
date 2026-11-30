import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import SchoolCard from '@/components/SchoolCard';
import { SCHOOLS } from '@/lib/data';
import { ORGANIZATION, SITE_NAME, SITE_URL, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'BestSchoolGuideSikar: Find and Compare Schools in Sikar, Rajasthan',
  description:
    'Explore 20 verified school profiles in Sikar. Compare CBSE, RBSE and ICSE schools by fees, boarding, facilities and area, and read practical guides for parents.',
  path: '/',
});

const popular = SCHOOLS.slice()
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (b.rating || 0) - (a.rating || 0))
  .slice(0, 3);

const HOME_BLOGS = [
  {
    href: '/blogs/school-visit-questions',
    label: 'School visits',
    title: 'What to ask during a school visit',
    text: 'Questions that reveal how a school works beyond the brochure.',
  },
  {
    href: '/blogs/compare-fees',
    label: 'Fees',
    title: 'How to compare school fees fairly',
    text: 'Turn fee sheets into a realistic annual family budget.',
  },
  {
    href: '/blogs/cbse-rbse',
    label: 'Boards',
    title: 'CBSE or RBSE: a parent-friendly guide',
    text: 'Think through curriculum, language and future plans.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            { ...ORGANIZATION, '@id': `${SITE_URL}/#organization` },
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: SITE_URL,
              publisher: { '@id': `${SITE_URL}/#organization` },
              inLanguage: 'en-IN',
              potentialAction: {
                '@type': 'SearchAction',
                target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/schools?q={search_term_string}` },
                'query-input': 'required name=search_term_string',
              },
            },
          ],
        }}
      />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">For parents in Sikar, Rajasthan</span>
            <h1>Find the right school with clearer facts.</h1>
            <p className="lede">
              Search schools across Sikar, then explore academics, facilities, fees, travel and parent-focused details
              at your own pace.
            </p>
            <form className="search-box" action="/schools" role="search">
              <label className="hidden" htmlFor="home-search">
                Search schools
              </label>
              <input id="home-search" name="q" type="search" placeholder="Search by school, board or area" />
              <button className="button" type="submit">
                Search schools
              </button>
            </form>
            <div className="chips">
              <Link className="chip" href="/schools?q=CBSE">CBSE</Link>
              <Link className="chip" href="/schools?q=RBSE">RBSE</Link>
              <Link className="chip" href="/schools?q=boarding">Boarding</Link>
              <Link className="chip" href="/schools?q=Piprali">Piprali Road</Link>
            </div>
            <p className="source-note">School listings include links to official school websites and Google Maps.</p>
          </div>
          <div className="hero-aside">
            <span className="eyebrow">One place to begin</span>
            <h2>Explore. Compare. Visit with confidence.</h2>
            <p>
              Browse twenty school profiles, compare every listing side by side, and use practical guides to prepare
              the questions that matter.
            </p>
            <div className="hero-steps">
              <span>01 &nbsp; Discover schools</span>
              <span>02 &nbsp; Compare details</span>
              <span>03 &nbsp; Plan a visit</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Browse your way</span>
              <h2>Start with what matters to your family</h2>
            </div>
            <Link className="button" href="/schools">See all schools</Link>
          </div>
          <div className="preference-grid">
            <Link className="card" href="/schools?q=CBSE">
              <h3>By board</h3>
              <p>Compare CBSE, RBSE, ICSE and Cambridge options.</p>
              <span className="link-arrow">Browse boards</span>
            </Link>
            <Link className="card" href="/schools?q=boarding">
              <h3>By school type</h3>
              <p>Find day, day-boarding and residential schools.</p>
              <span className="link-arrow">Browse types</span>
            </Link>
            <Link className="card" href="/schools?q=Piprali">
              <h3>By area</h3>
              <p>Explore schools near key Sikar neighbourhoods.</p>
              <span className="link-arrow">Browse areas</span>
            </Link>
            <Link className="card" href="/schools">
              <h3>By verified details</h3>
              <p>Check profiles, official sources and current contacts.</p>
              <span className="link-arrow">Open directory</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Popular profiles</span>
              <h2>Schools parents are exploring</h2>
            </div>
            <Link className="button" href="/compare">Open comparison</Link>
          </div>
          <div className="school-grid">
            {popular.map((school) => (
              <SchoolCard key={school.id} school={school} compact />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Built for better decisions</span>
              <h2>From discovery to a confident shortlist</h2>
            </div>
          </div>
          <div className="trust-grid">
            <article className="card">
              <span className="eyebrow">01</span>
              <h3>Inside-out profiles</h3>
              <p>Boards, classes, facilities, fees, reviews, contacts, sources and admission context.</p>
            </article>
            <article className="card">
              <span className="eyebrow">02</span>
              <h3>Working comparison</h3>
              <p>Add any school in the directory and compare the same decision points side by side.</p>
            </article>
            <article className="card">
              <span className="eyebrow">03</span>
              <h3>Practical blogs</h3>
              <p>Use parent-friendly checklists for visits, fees, commute and admission documents.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Blogs</span>
              <h2>Answers for common parent questions</h2>
            </div>
            <Link className="button" href="/blogs">View all blogs</Link>
          </div>
          <div className="article-grid">
            {HOME_BLOGS.map((blog) => (
              <Link key={blog.href} className="card clickable-card" href={blog.href}>
                <span className="eyebrow">{blog.label}</span>
                <h3>{blog.title}</h3>
                <p>{blog.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="center-cta">
        <div className="container">
          <h2>Ready to make your shortlist?</h2>
          <p>Search schools across Sikar and compare the details that matter most to your family.</p>
          <div className="row">
            <Link className="button" href="/schools">Find schools</Link>
            <Link className="button" href="/blogs">Read blogs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
