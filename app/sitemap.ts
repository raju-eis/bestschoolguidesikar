import type { MetadataRoute } from 'next';
import { BLOGS, SCHOOLS, articlePath, schoolPath } from '@/lib/data';
import { PUBLISHED, absoluteUrl } from '@/lib/site';

// Content snapshot date of the school data and articles.
const lastModified = new Date(PUBLISHED);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/schools',
    '/compare',
    '/blogs',
    '/about',
    ...BLOGS.map(articlePath),
    ...SCHOOLS.map(schoolPath),
  ];
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified }));
}
