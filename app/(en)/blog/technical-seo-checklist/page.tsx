import type { Metadata } from 'next';
import { en } from '@/content/en';
import { getPost } from '@/content/blog';
import { buildMetadata } from '@/lib/meta';
import PostView from '@/components/PostView';

const PAGE_ID = 'post-checklist' as const;
const post = getPost(PAGE_ID)!;
const copy = post.copy.en!;

export const metadata: Metadata = buildMetadata(PAGE_ID, 'en', {
  title: copy.metaTitle,
  description: copy.description,
  ogTitle: copy.title,
});

export default function Page() {
  return <PostView pageId={PAGE_ID} c={en} post={post} />;
}
