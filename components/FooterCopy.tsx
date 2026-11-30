'use client';

import { usePathname } from 'next/navigation';

const HOME =
  'Clear school information for parents in Sikar. Always confirm current fees, admissions and affiliation directly with the school.';
const ARTICLE = 'Practical guidance for school decisions in Sikar.';

// Per-page footer sentence, as on the original static pages.
function copyFor(path: string): string {
  if (path === '/schools') return 'Profiles are based on public Google Maps listings and official school sources. Always confirm current admissions and fees.';
  if (path.startsWith('/school/')) return 'Profile content is paraphrased from official school sources. Verify current details directly with the school.';
  if (path === '/compare') return 'Compare verified public information, then confirm the current session directly with each school.';
  if (path === '/blogs') return 'Clear school information and practical decision support for Sikar parents.';
  if (path.startsWith('/blogs/') || path === '/top-10-schools-in-sikar' || path === '/best-school-in-sikar') return ARTICLE;
  if (path === '/about') return 'Clear school information for parents in Sikar.';
  return HOME;
}

export default function FooterCopy() {
  return <p className="footer-copy">{copyFor(usePathname())}</p>;
}
