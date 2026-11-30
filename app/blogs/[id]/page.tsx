import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Article, { articleMeta } from '@/components/Article';
import { BLOGS, getBlog } from '@/lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.filter((blog) => !blog.path).map((blog) => ({ id: blog.id }));
}

export async function generateMetadata({ params }: PageProps<'/blogs/[id]'>): Promise<Metadata> {
  const blog = getBlog((await params).id);
  return blog && !blog.path ? articleMeta(blog) : {};
}

export default async function BlogPage({ params }: PageProps<'/blogs/[id]'>) {
  const blog = getBlog((await params).id);
  if (!blog || blog.path) notFound();
  return <Article blog={blog} />;
}
