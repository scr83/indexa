import Link from 'next/link';
import type { Content } from '@/content/types';
import { BLOG_UI, BLOG_AUTHOR, postsFor, type Post } from '@/content/blog';
import { requirePath, type PageId } from '@/lib/routes';
import { buildPostGraph } from '@/lib/schema';
import Nav from './Nav';
import SubpageHero from './SubpageHero';
import Contact from './Contact';
import Footer from './Footer';

const fmt = (iso: string, locale: Content['locale']) =>
  new Intl.DateTimeFormat(locale === 'sr' ? 'sr-Latn-RS' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));

export default function PostView({ pageId, c, post }: { pageId: PageId; c: Content; post: Post }) {
  const copy = post.copy[c.locale]!;
  const ui = BLOG_UI[c.locale];
  const others = postsFor(c.locale).filter((p) => p.id !== post.id);

  return (
    <>
      <Nav c={c} pageId={pageId} />
      <SubpageHero
        kicker={ui.kicker}
        h1={copy.title}
        sub={copy.dek}
        crumb={{ label: ui.allPosts, href: requirePath('blog', c.locale) }}
      />

      <section className="ivory">
        <div className="wrap pad">
          <div className="post-meta mono">
            <span>
              {ui.by} {BLOG_AUTHOR}
            </span>
            <span>
              {ui.published} {fmt(post.published, c.locale)}
            </span>
            {post.updated !== post.published && (
              <span>
                {ui.updated} {fmt(post.updated, c.locale)}
              </span>
            )}
            <span>
              {copy.minutes} {ui.minutes}
            </span>
          </div>
          <article className="post" dangerouslySetInnerHTML={{ __html: copy.html }} />
          <ul className="chips post-tags">
            {copy.tags.map((t) => (
              <li key={t} className="mono">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {others.length > 0 && (
        <section className="stone">
          <div className="wrap pad">
            <h2>{ui.moreH2}</h2>
            <div className="bcards">
              {others.map((p) => (
                <Link href={requirePath(p.id, c.locale)} key={p.id}>
                  <span className="tag mono">
                    {p.copy[c.locale]!.minutes} {ui.minutes}
                  </span>
                  <span className="t">{p.copy[c.locale]!.title}</span>
                  <span className="b">{p.copy[c.locale]!.dek}</span>
                  <span className="go mono">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Contact c={c} />
      <Footer c={c} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPostGraph(c, post, copy, pageId)) }}
      />
    </>
  );
}
