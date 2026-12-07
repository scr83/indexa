import Link from 'next/link';
import type { Content } from '@/content/types';
import { BLOG_UI, postsFor } from '@/content/blog';
import { requirePath } from '@/lib/routes';
import { buildBlogIndexGraph } from '@/lib/schema';
import Nav from './Nav';
import SubpageHero from './SubpageHero';
import Contact from './Contact';
import Footer from './Footer';

export default function BlogIndexView({ c }: { c: Content }) {
  const ui = BLOG_UI[c.locale];
  const posts = postsFor(c.locale);
  return (
    <>
      <Nav c={c} pageId="blog" />
      <SubpageHero kicker={ui.kicker} h1={ui.h1} sub={ui.sub} />

      <section className="ivory">
        <div className="wrap pad">
          <div className="bcards">
            {posts.map((p) => {
              const copy = p.copy[c.locale]!;
              return (
                <Link href={requirePath(p.id, c.locale)} key={p.id}>
                  <span className="tag mono">
                    {copy.tags[0]} · {copy.minutes} {ui.minutes}
                  </span>
                  <span className="t">{copy.title}</span>
                  <span className="b">{copy.description}</span>
                  <span className="go mono">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Contact c={c} />
      <Footer c={c} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBlogIndexGraph(c)) }}
      />
    </>
  );
}
