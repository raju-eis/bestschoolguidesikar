import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CompareButton from '@/components/CompareButton';
import JsonLd from '@/components/JsonLd';
import SchoolImage from '@/components/SchoolImage';
import { CONTAIN_IMAGES, IMAGE_SIZES, SCHOOLS, feeText, getSchoolBySlug, isBoarding, reviewDate, schoolPath, type School } from '@/lib/data';
import { absoluteUrl, breadcrumbs, pageMeta } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return SCHOOLS.map((school) => ({ slug: school.slug }));
}

const lowestFee = (s: School) => (s.feeRows ? Math.min(...s.feeRows.map(([, amount]) => amount)) : null);

function describe(s: School): string {
  const fee = lowestFee(s);
  const fees = fee
    ? `${s.feeYear} tuition from ₹${fee.toLocaleString('en-IN')}`
    : s.feeStatus === 'published'
      ? 'published fee reference'
      : 'fee guidance';
  // Drop editorial caveats after the first comma, e.g. 'Early years to XI, confirm current grades'.
  const head = (place: string) =>
    `${s.name}, ${place}: ${s.board} school for ${s.classes.split(',')[0]} (${s.type.toLowerCase()}).`;
  const withArea = head(s.area === 'Sikar' ? 'Sikar' : `${s.area}, Sikar`);
  // Longest variant that fits a ~155-char snippet.
  return (
    [
      `${withArea} See ${fees}, admission details, facilities and contacts.`,
      `${withArea} See ${fees}, admission & contacts.`,
      `${head('Sikar')} See ${fees}, admission & contacts.`,
    ].find((d) => d.length <= 155) ?? `${head('Sikar')} See ${fees}, admission & contacts.`
  );
}

const profileTitle = (s: School) => {
  const title = `${s.name}, Sikar: Fees, Admission & Facilities`;
  return title.length <= 60 ? title : `${s.name}, Sikar: Fees & Admission`;
};

export async function generateMetadata({ params }: PageProps<'/school/[slug]'>): Promise<Metadata> {
  const school = getSchoolBySlug((await params).slug);
  if (!school) return {};
  return pageMeta({
    title: profileTitle(school),
    description: describe(school),
    path: schoolPath(school),
    // Logo banners (e.g. 650x70) make unreadable social cards, so they fall back to the brand card.
    image:
      school.image && !CONTAIN_IMAGES.has(school.image)
        ? { url: school.image, ...IMAGE_SIZES[school.image], alt: `${school.name} campus image from the official school website` }
        : null,
  });
}

function related(school: School): School[] {
  const boards = school.board.match(/[A-Za-z]{3,}/g) ?? [];
  return SCHOOLS.filter(
    (s) => s.id !== school.id && (s.area === school.area || boards.some((b) => s.board.includes(b))),
  )
    .sort((a, b) => Number(b.area === school.area) - Number(a.area === school.area) || (b.reviews || 0) - (a.reviews || 0))
    .slice(0, 4);
}

const QUESTIONS = [
  'Which classes have seats for the current session?',
  "What is the full annual cost for your child's class?",
  'How are learning progress and parent communication handled?',
  'Can you visit classrooms, sports areas and boarding spaces?',
];

export default async function SchoolPage({ params }: PageProps<'/school/[slug]'>) {
  const school = getSchoolBySlug((await params).slug);
  if (!school) notFound();

  const hostelText =
    school.hostelDetail ||
    (isBoarding(school)
      ? 'The school lists a boarding or residential option. Confirm class eligibility, room type, supervision, meals and annual charges directly.'
      : 'No hostel provision was identified on the official pages reviewed. Confirm directly if residential care is important to your family.');
  const others = related(school);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'School',
          name: school.name,
          description: school.summary,
          url: school.website,
          ...(school.image ? { image: absoluteUrl(school.image) } : {}),
          telephone: school.phone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: school.address,
            addressLocality: 'Sikar',
            addressRegion: 'Rajasthan',
            addressCountry: 'IN',
          },
          sameAs: [school.website],
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Schools', '/schools'],
          [school.name, schoolPath(school)],
        ])}
      />
      <section className="profile-hero">
        <div className="container profile-grid">
          <div className="profile-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/schools">Schools</Link> /{' '}
              <span aria-current="page">{school.name}</span>
            </nav>
            {school.featured ? (
              <span className="micro-badge">Featured school</span>
            ) : (
              <span className="eyebrow">Verified school profile</span>
            )}
            <h1>{school.name}</h1>
            <p className="lede">{school.summary}</p>
            <div className="facts">
              <span className="fact">{school.board}</span>
              <span className="fact">{school.classes}</span>
              <span className="fact">{school.type}</span>
              {school.rating ? <span className="fact">{school.rating} Google rating</span> : null}
            </div>
            <div className="row">
              <CompareButton id={school.id} />
              <a className="button" href={school.maps} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </div>
          </div>
          <SchoolImage school={school} className="profile-photo" sizes="(max-width: 900px) 100vw, 600px" preload />
        </div>
      </section>
      <section className="section">
        <div className="container profile-layout">
          <div className="profile-main">
            <section className="profile-section">
              <span className="eyebrow">At a glance</span>
              <h2>School overview</h2>
              <div className="detail-list">
                <div className="detail-row"><strong>Board</strong><span>{school.board}</span></div>
                <div className="detail-row"><strong>Classes</strong><span>{school.classes}</span></div>
                <div className="detail-row"><strong>Type</strong><span>{school.type}</span></div>
                <div className="detail-row"><strong>Address</strong><span>{school.address}</span></div>
                <div className="detail-row">
                  <strong>Phone</strong>
                  <span>
                    <a href={`tel:+91${school.phone.replace(/\D/g, '').replace(/^0/, '')}`}>{school.phone}</a>
                  </span>
                </div>
              </div>
            </section>
            <section className="profile-section">
              <span className="eyebrow">Inside the campus</span>
              <h2>Facilities</h2>
              <div className="facility-grid">
                {school.facilities.map((facility) => (
                  <div key={facility} className="facility">{facility}</div>
                ))}
              </div>
            </section>
            <section className="profile-section">
              <span className="eyebrow">Fees</span>
              <h2>What the published information says</h2>
              <p>{feeText(school)}</p>
              {school.feeRows && (
                <table className="fee-table">
                  <caption>Published annual tuition, {school.feeYear}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Class</th>
                      <th scope="col">Annual tuition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {school.feeRows.map(([grade, amount]) => (
                      <tr key={grade}>
                        <td>{grade}</td>
                        <td>₹{amount.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <p className="source-note">
                Fee schedules vary by class and session. Request a written current quote that includes transport, books,
                uniforms and optional services.
              </p>
              {school.feeSource && (
                <a className="text-link" href={school.feeSource} target="_blank" rel="noopener noreferrer">
                  See the school&apos;s published fee source
                </a>
              )}
            </section>
            <section className="profile-section">
              <span className="eyebrow">Boarding and daily care</span>
              <h2>Hostel and transport</h2>
              <p>{hostelText}</p>
              <p>
                Ask about supervision, health support, meal plans, pickup routes and the extra cost of these services
                before applying.
              </p>
              {school.hostelSource && (
                <a className="text-link" href={school.hostelSource} target="_blank" rel="noopener noreferrer">
                  See official boarding information
                </a>
              )}
            </section>
            <section className="profile-section">
              <span className="eyebrow">Parent feedback</span>
              <h2>Google Maps reviews</h2>
              <p>
                {school.rating
                  ? `The Google Maps listing showed a ${school.rating} rating across ${school.reviews} reviews on ${reviewDate(school)}. Ratings change. Individual review text was not available in the checked listing, so open Maps for any currently visible comments.`
                  : `A rating and review count were not visible in the checked listing. Open Google Maps to check current feedback. Listing snapshot: ${reviewDate(school)}.`}
              </p>
              <a className="text-link" href={school.maps} target="_blank" rel="noopener noreferrer">
                Open Google Maps reviews
              </a>
            </section>
            {school.admissionDetail && (
              <section className="profile-section">
                <span className="eyebrow">Admissions</span>
                <h2>Application details</h2>
                <p>{school.admissionDetail}</p>
                <a className="text-link" href={school.admissionSource} target="_blank" rel="noopener noreferrer">
                  Read the official admission guidelines
                </a>
              </section>
            )}
            <section className="profile-section">
              <span className="eyebrow">Admission planning</span>
              <h2>Questions to ask the school</h2>
              <div className="facility-grid">
                {QUESTIONS.map((q) => (
                  <div key={q} className="facility">{q}</div>
                ))}
              </div>
            </section>
          </div>
          <aside className="profile-sidebar" aria-label="Official sources and next steps">
            <div className="outlined-feature">
              <span className="eyebrow">Official sources</span>
              <h2 className="title-sm">Verify before admission</h2>
              <a className="button" href={school.website} target="_blank" rel="noopener noreferrer">
                Visit official website
              </a>
              <a className="button" href={school.maps} target="_blank" rel="noopener noreferrer">
                View Google Maps listing
              </a>
              <p className="source-note">
                Campus details are paraphrased from official school pages. Google Maps snapshot: {reviewDate(school)}.
              </p>
            </div>
            <div className="card">
              <span className="eyebrow">Next step</span>
              <h2 className="title-sm">Compare this school</h2>
              <p>Add this school alongside any other listing in the directory.</p>
              <Link className="button" href="/compare">Open comparison</Link>
            </div>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section soft-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Keep exploring</span>
                <h2>Other schools in Sikar</h2>
              </div>
              <Link className="button" href="/schools">See all schools</Link>
            </div>
            <div className="preference-grid">
              {others.map((s) => (
                <Link key={s.id} className="card clickable-card" href={schoolPath(s)}>
                  <h3>{s.name}</h3>
                  <p>
                    {s.board} • {s.area}
                  </p>
                  <span className="link-arrow">View profile</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
