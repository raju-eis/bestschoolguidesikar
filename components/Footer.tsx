import Link from 'next/link';
import FooterCopy from '@/components/FooterCopy';
import { getSchoolById, schoolPath } from '@/lib/data';

const euro = getSchoolById('euro-international')!;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="stack">
          <h2 className="title-sm">BestSchoolGuideSikar</h2>
          <FooterCopy />
          <small>School data checked 26 September 2026</small>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <Link href="/schools">Find schools</Link>
            <Link href="/compare">Compare</Link>
          </div>
          <div>
            <strong>Learn</strong>
            <Link href="/blogs">Blogs</Link>
            <Link href="/about">About</Link>
          </div>
          <div>
            <strong>Featured</strong>
            <Link href={schoolPath(euro)}>Euro International</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
