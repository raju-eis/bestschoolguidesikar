import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { articlePath, getSchoolById, isBoarding, reviewDate, schoolPath, type Blog, type School } from '@/lib/data';
import { ORGANIZATION, PUBLISHED, absoluteUrl, breadcrumbs, pageMeta } from '@/lib/site';

export function articleMeta(blog: Blog) {
  return pageMeta({
    title: blog.seoTitle || `${blog.title}: BestSchoolGuideSikar`,
    description: blog.seoDescription || blog.summary,
    path: articlePath(blog),
    type: 'article',
  });
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Article({ blog }: { blog: Blog }) {
  const ranked = (blog.ranking ?? []).map(getSchoolById).filter((s): s is School => Boolean(s));
  const path = articlePath(blog);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: blog.title,
          description: blog.seoDescription || blog.summary,
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          author: ORGANIZATION,
          publisher: ORGANIZATION,
          image: absoluteUrl('/opengraph-image'),
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(path) },
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Blogs', '/blogs'],
          [blog.title, path],
        ])}
      />
      {ranked.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: blog.title,
            numberOfItems: ranked.length,
            itemListElement: ranked.map((school, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: school.name,
              url: absoluteUrl(schoolPath(school)),
            })),
          }}
        />
      )}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blogs">Blogs</Link> / <span aria-current="page">{blog.label}</span>
          </nav>
          <span className="eyebrow">{blog.label}</span>
          <h1>{blog.title}</h1>
          <p className="lede">{blog.summary}</p>
          <div className="facts">
            <span className="fact">{blog.readTime}</span>
            <span className="fact">For Sikar parents</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container article-layout">
          <article className="article-body">
            {blog.sections.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            {ranked.map((school, index) => (
              <section key={school.id} className="ranking-entry">
                <span className="eyebrow">
                  {pad(index + 1)} / {pad(ranked.length)}
                </span>
                <h2>{school.name}</h2>
                <p>{school.summary}</p>
                <div className="detail-list">
                  <div className="detail-row">
                    <strong>Curriculum</strong>
                    <span>
                      {school.board}, {school.classes}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Area and type</strong>
                    <span>
                      {school.area}, {school.type}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Fees</strong>
                    <span>
                      {school.feeSummary || school.feeNote || 'Ask the school for the current class-wise schedule.'}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Boarding</strong>
                    <span>
                      {school.hostelDetail ||
                        (isBoarding(school)
                          ? 'Boarding provision listed; confirm details with the school.'
                          : 'No hostel provision identified on reviewed pages.')}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Facilities</strong>
                    <span>{school.facilities.slice(0, 5).join(', ')}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Reviews</strong>
                    <span>
                      {school.rating
                        ? `${school.rating} from ${school.reviews} Google reviews, ${reviewDate(school)} snapshot`
                        : 'Check current parent reviews on Google Maps'}
                    </span>
                  </div>
                </div>
                <div className="row">
                  <Link className="button" href={schoolPath(school)}>
                    {school.name} profile
                  </Link>
                  <a className="button" href={school.website} target="_blank" rel="noopener noreferrer">
                    Official website
                  </a>
                </div>
              </section>
            ))}
            <section className="outlined-feature">
              <h2>Make the final check directly</h2>
              <p>
                These rankings are an editorial starting point, based on publicly available school information. Each
                family&apos;s best fit can differ. Confirm current fees, admissions and campus details with the schools
                before deciding.
              </p>
              <Link className="button" href="/schools">
                Explore all school profiles
              </Link>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
