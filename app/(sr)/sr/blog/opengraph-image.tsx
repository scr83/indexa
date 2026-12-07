import { BLOG_UI } from '@/content/blog';
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

const ui = BLOG_UI.sr;

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = ui.meta.title;

export default async function Image() {
  return ogImage({ kicker: ui.kicker, title: ui.h1, sub: ui.sub, locale: 'sr' });
}
