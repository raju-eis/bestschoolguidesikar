import { NextResponse, type NextRequest } from 'next/server';
import { BLOGS, SCHOOLS, articlePath, getSchoolById, schoolPath } from '@/lib/data';

// Old /school-detail?id=X ids from the legacy .htaccess, mapped to current school ids.
const SCHOOL_DETAIL_IDS: Record<string, string> = {
  euro: 'euro-international',
  prince: 'prince-academy',
  swami: 'swami-keshwanand',
  'prince-sainik': 'prince-sainik',
  vidyabharati: 'vidya-bharati',
  'mhs-world': 'mhs-world',
  tagore: 'tagore-international',
  floreto: 'floreto-world',
  daffodils: 'daffodils-world',
  'prince-rbse': 'prince-school',
};

export function legacyDestination(pathname: string, id: string | null): string {
  if (pathname === '/school.html' || pathname === '/school') {
    const school = id ? getSchoolById(id) : undefined;
    return school ? schoolPath(school) : '/schools';
  }
  if (pathname === '/article.html' || pathname === '/article') {
    const blog = id ? BLOGS.find((b) => b.id === id) : undefined;
    return blog ? articlePath(blog) : '/blogs';
  }
  const mapped = id ? SCHOOL_DETAIL_IDS[id.toLowerCase()] : undefined;
  const school = mapped ? SCHOOLS.find((s) => s.id === mapped) : undefined;
  return school ? schoolPath(school) : '/schools';
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = legacyDestination(url.pathname, url.searchParams.get('id'));
  url.search = '';
  return NextResponse.redirect(url, 301);
}

export const config = {
  // /school and /article were the old public profile/article URLs (.htaccess stripped .html, kept ?id=).
  matcher: ['/school.html', '/school', '/article.html', '/article', '/school-detail', '/school-detail.html'],
};
