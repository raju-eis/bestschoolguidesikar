import type { Metadata } from 'next';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bestschoolguidesikar.com').replace(/\/$/, '');
export const SITE_NAME = 'BestSchoolGuideSikar';
export const PUBLISHED = '2026-10-06';

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: { url: string; width: number; height: number; alt: string } | null;
};

/** Per-page metadata: canonical, Open Graph and Twitter card share one source of truth. */
export function pageMeta({ title, description, path, type = 'website', image }: PageMetaInput): Metadata {
  const images = [
    image ?? { url: '/opengraph-image', width: 1200, height: 630, alt: `${SITE_NAME}: find and compare schools in Sikar` },
  ];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images,
      ...(type === 'article' ? { publishedTime: PUBLISHED, modifiedTime: PUBLISHED } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}

export const ORGANIZATION = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl('/icon.svg'),
};

export function breadcrumbs(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
