import Article, { articleMeta } from '@/components/Article';
import { getBlog } from '@/lib/data';

const blog = getBlog('top-10-sikar')!;

export const metadata = articleMeta(blog);

export default function TopTenPage() {
  return <Article blog={blog} />;
}
