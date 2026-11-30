import Link from 'next/link';
import CompareTool from '@/components/CompareTool';
import { SCHOOLS } from '@/lib/data';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Compare Schools in Sikar Side by Side | BestSchoolGuideSikar',
  description:
    'Compare Sikar schools side by side: board, classes, area, fees, hostel, Google Maps rating snapshot, facilities and contact details for every school in the directory.',
  path: '/compare',
});

export default function ComparePage() {
  return (
    <>
      <CompareTool schools={SCHOOLS}>
        <span className="eyebrow">School comparison</span>
        <h1>Compare schools side by side</h1>
        <p className="lede">
          Add any school from the directory. Select or remove schools below and scroll across the table to review every
          choice.
        </p>
      </CompareTool>
      <section className="section soft-section">
        <div className="container">
          <span className="eyebrow">Use the comparison well</span>
          <h2>Turn facts into better questions</h2>
          <p className="lede">
            Open each profile, verify current fees, then visit your top choices with the same checklist.
          </p>
          <div className="row">
            <Link className="button" href="/blogs/compare-schools">
              Read the comparison guide
            </Link>
            <Link className="button" href="/schools">
              Browse all schools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
