'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV = [
  { href: '/schools', label: 'Find schools', match: ['/schools', '/school/'] },
  { href: '/compare', label: 'Compare', match: ['/compare'] },
  { href: '/blogs', label: 'Blogs', match: ['/blogs', '/top-10-schools-in-sikar', '/best-school-in-sikar'] },
  { href: '/about', label: 'About', match: ['/about'] },
];

export default function Header() {
  const pathname = usePathname();
  // Open state is tied to the path, so any navigation closes the menu.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true"></span>
          <span className="brand-copy">
            <strong>BestSchoolGuideSikar</strong>
            <small>Schools, clearly compared</small>
          </span>
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          Menu
        </button>
        <nav className={`nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.match.some((m) => pathname === m || pathname.startsWith(m.endsWith('/') ? m : `${m}/`)) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
