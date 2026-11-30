import Link from 'next/link';
import Directory from '@/components/Directory';
import JsonLd from '@/components/JsonLd';
import { SCHOOLS, directoryOrder, schoolPath } from '@/lib/data';
import { absoluteUrl, breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Schools in Sikar: CBSE, RBSE & ICSE School Directory',
  description:
    'Search 20 schools in Sikar by board, area, school type and fee information. Filter CBSE, RBSE, ICSE and boarding schools and open verified profiles.',
  path: '/schools',
});

const ordered = directoryOrder(SCHOOLS);

export default function SchoolsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Schools in Sikar',
          numberOfItems: ordered.length,
          itemListElement: ordered.map((school, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: school.name,
            url: absoluteUrl(schoolPath(school)),
          })),
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Schools', '/schools'],
        ])}
      />
      <Directory schools={ordered} />
      <section className="section soft-section">
        <div className="container intro-links">
          <span className="eyebrow">Choosing a school in Sikar</span>
          <h2>How to use this directory</h2>
          <p className="lede">
            Sikar families can choose between CBSE, RBSE, ICSE and Cambridge-oriented schools, and between day,
            day-boarding and residential campuses. Start with the board and school type that suit your child, check the
            commute from your area, then compare published fee references, boarding details and facilities. Every
            profile links to the school&apos;s official website and Google Maps listing so you can confirm current fees
            and admissions directly.
          </p>
          <div className="row">
            <Link className="button" href="/top-10-schools-in-sikar">
              Top 10 schools in Sikar
            </Link>
            <Link className="button" href="/best-school-in-sikar">
              Best school in Sikar guide
            </Link>
            <Link className="button" href="/compare">
              Compare schools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
