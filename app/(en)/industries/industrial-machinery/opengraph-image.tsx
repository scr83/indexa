import { enBlocks } from '@/content/pages/en-blocks';
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

const p = enBlocks['industry-machinery'];

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = p.meta.ogTitle ?? p.meta.title;

export default async function Image() {
  return ogImage({ kicker: p.kicker, title: p.h1, sub: p.sub, locale: 'en' });
}
