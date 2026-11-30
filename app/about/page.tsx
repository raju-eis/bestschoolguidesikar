import Link from 'next/link';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About BestSchoolGuideSikar: How We Profile Schools in Sikar',
  description:
    'How BestSchoolGuideSikar helps parents discover, verify and compare schools in Sikar using Google Maps listings and official school sources.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section className="section soft-section">
        <div className="container about-hero">
          <div className="stack">
            <span className="eyebrow">About BestSchoolGuideSikar</span>
            <h1>School choice deserves clearer information.</h1>
            <p className="lede">
              We help parents understand schools from the inside out, with consistent profiles, direct sources and
              working comparison tools.
            </p>
            <Link className="button" href="/schools">
              Explore schools
            </Link>
          </div>
          <aside className="principle">
            <span className="eyebrow">Our principle</span>
            <h2>Useful facts before persuasive claims.</h2>
            <p>
              Every profile follows the same parent-friendly structure, so schools are easier to understand and compare.
            </p>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container mission-grid">
          <div className="stack">
            <span className="eyebrow">Our method</span>
            <h2>Discover, verify, compare, then visit.</h2>
            <p>
              We use Google Maps to identify local schools and official school websites for profile content and campus
              images. Ratings, admissions and fees can change, so every profile links back to the source.
            </p>
          </div>
          <div className="trust-grid" style={{ gridTemplateColumns: '1fr' }}>
            <article className="card">
              <h3>Google Maps discovery</h3>
              <p>Local listings, contact details, locations, ratings and review counts.</p>
            </article>
            <article className="card">
              <h3>Official school sources</h3>
              <p>Boards, classes, facilities, campus information, images and published fee references.</p>
            </article>
            <article className="card">
              <h3>Parent-focused tools</h3>
              <p>Functional filters, side-by-side comparison and practical blogs.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="center-cta">
        <div className="container">
          <h2>Start with the schools, then follow the questions.</h2>
          <p>Explore profiles, compare options and read practical blogs built for Sikar parents.</p>
          <div className="row">
            <Link className="button" href="/schools">Find schools</Link>
            <Link className="button" href="/blogs">Read blogs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
