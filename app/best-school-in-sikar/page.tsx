import Article, { articleMeta } from '@/components/Article';
import { getBlog } from '@/lib/data';

const blog = getBlog('best-school-sikar')!;

export const metadata = articleMeta(blog);

export default function BestSchoolPage() {
  return <Article blog={blog} />;
}
