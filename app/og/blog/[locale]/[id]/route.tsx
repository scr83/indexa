import { BLOG_UI, POSTS, getPost } from '@/content/blog';
import { ogImage } from '@/lib/og';
import type { Locale, PageId } from '@/lib/routes';

/* A stable, unhashed URL for each post's social card, so the BlogPosting
   JSON-LD can name an image. The per-page opengraph-image files carry a
   content hash in their URL, which cannot be written into structured data. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.flatMap((p) => (Object.keys(p.copy) as Locale[]).map((locale) => ({ locale, id: p.id })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const copy = getPost(id as PageId)?.copy[locale as Locale];
  if (!copy) return new Response('Not found', { status: 404 });
  return ogImage({ kicker: BLOG_UI[locale as Locale].kicker, title: copy.title, sub: copy.dek, locale: locale as Locale });
}
