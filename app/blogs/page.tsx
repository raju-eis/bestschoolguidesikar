import Link from 'next/link';
import BlogLibrary from '@/components/BlogLibrary';
import JsonLd from '@/components/JsonLd';
import { BLOGS, articlePath } from '@/lib/data';
import { breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'School Guides for Sikar Parents: Admissions, Fees & Boards',
  description:
    'Practical blogs for parents in Sikar on school admissions, comparing fees, CBSE vs RBSE, school visits and commute, plus our top 10 schools in Sikar guide.',
  path: '/blogs',
});

export default function BlogsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Blogs', '/blogs'],
        ])}
      />
      <BlogLibrary
        blogs={BLOGS.map((b) => ({
          id: b.id,
          category: b.category,
          label: b.label,
          title: b.title,
          summary: b.summary,
          readTime: b.readTime,
          href: articlePath(b),
        }))}
      >
        <span className="eyebrow">Blogs for Sikar parents</span>
        <h1>Helpful answers for school decisions</h1>
        <p className="lede">Practical guidance on admissions, fees, boards, school visits and everyday planning.</p>
        <div className="featured-blog">
          <Link className="feature-story" href="/top-10-schools-in-sikar">
            <span className="eyebrow">Featured blog</span>
            <h2>Top 10 Schools in Sikar 2026</h2>
            <p>Ten schools compared with the same set of facts for every entry.</p>
            <span className="link-arrow">Explore the top 10 →</span>
          </Link>
          <Link className="feature-story" href="/best-school-in-sikar">
            <span className="eyebrow">Featured blog</span>
            <h2>Best School in Sikar</h2>
            <p>A closer look at five Sikar options, with fees, boarding and facilities presented consistently.</p>
            <span className="link-arrow">Explore the top five →</span>
          </Link>
        </div>
      </BlogLibrary>
    </>
  );
}
