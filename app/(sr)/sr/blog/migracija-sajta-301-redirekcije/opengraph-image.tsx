import { BLOG_UI, getPost } from '@/content/blog';
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

const copy = getPost('post-migration')!.copy.sr!;

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = copy.title;

export default async function Image() {
  return ogImage({ kicker: BLOG_UI.sr.kicker, title: copy.title, sub: copy.dek, locale: 'sr' });
}
