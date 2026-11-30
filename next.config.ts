import type { NextConfig } from 'next';

const PAGES: [string, string][] = [
  ['/index.html', '/'],
  ['/schools.html', '/schools'],
  ['/compare.html', '/compare'],
  ['/blogs.html', '/blogs'],
  ['/about.html', '/about'],
  ['/top-10-schools-in-sikar.html', '/top-10-schools-in-sikar'],
  ['/best-school-in-sikar.html', '/best-school-in-sikar'],
  // Legacy profile slugs from the old .htaccess that differ from (or no longer have) a profile.
  ['/school/prince-academy-sikar', '/school/prince-academy-of-higher-education-sikar'],
  ['/school/pcp-sikar', '/schools'],
  ['/school/prince-lotus-valley-school-sikar', '/schools'],
  ['/school/narayana-e-techno-school-sikar', '/schools'],
  ['/school/vardhan-world-school-sikar', '/schools'],
];

const nextConfig: NextConfig = {
  async redirects() {
    return PAGES.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
