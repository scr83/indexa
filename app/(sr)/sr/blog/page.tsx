import type { Metadata } from 'next';
import { sr } from '@/content/sr';
import { BLOG_UI } from '@/content/blog';
import { buildMetadata } from '@/lib/meta';
import BlogIndexView from '@/components/BlogIndexView';

export const metadata: Metadata = buildMetadata('blog', 'sr', BLOG_UI.sr.meta);

export default function Page() {
  return <BlogIndexView c={sr} />;
}
