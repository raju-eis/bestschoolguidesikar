import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | BestSchoolGuideSikar' },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="center-cta">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>We could not find that page</h1>
        <p>The link may be old or mistyped. These pages will help you continue your school search in Sikar.</p>
        <div className="row">
          <Link className="button" href="/schools">Find schools</Link>
          <Link className="button" href="/top-10-schools-in-sikar">Top 10 schools in Sikar</Link>
          <Link className="button" href="/compare">Compare schools</Link>
          <Link className="button" href="/blogs">Read blogs</Link>
          <Link className="button" href="/">Home</Link>
        </div>
      </div>
    </section>
  );
}
