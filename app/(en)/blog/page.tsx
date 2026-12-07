import type { Metadata } from 'next';
import { en } from '@/content/en';
import { BLOG_UI } from '@/content/blog';
import { buildMetadata } from '@/lib/meta';
import BlogIndexView from '@/components/BlogIndexView';

export const metadata: Metadata = buildMetadata('blog', 'en', BLOG_UI.en.meta);

export default function Page() {
  return <BlogIndexView c={en} />;
}
