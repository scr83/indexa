import Link from 'next/link';
import type { Block, BlockPage, Content } from '@/content/types';
import { pathFor, requirePath, type PageId } from '@/lib/routes';
import { buildBlockGraph } from '@/lib/schema';
import Nav from './Nav';
import SubpageHero from './SubpageHero';
import CaseCards from './CaseCards';
import Faq from './Faq';
import Related from './Related';
import Contact from './Contact';
import Footer from './Footer';

/* One composition for the industry and company pages. A page is a hero and an
   ordered run of typed blocks; each block kind has one renderer here, so a new
   page is copy and not markup. Bands alternate ivory and stone by position so
   the rhythm matches the rest of the site whatever the blocks are. */

function Head({ b }: { b: { label?: string; h2: string; intro?: string } }) {
  return (
    <div className="sec-head">
      <div className="sec-label">{b.label ?? ''}</div>
      <div>
        <h2>{b.h2}</h2>
        {b.intro && <p className="sub">{b.intro}</p>}
      </div>
    </div>
  );
}

function Body({ b, c }: { b: Exclude<Block, { kind: 'faq' | 'related' }>; c: Content }) {
  switch (b.kind) {
    case 'prose':
      return (
        <div className="prose-body wide">
          {b.paras.map((t) => (
            <p key={t.slice(0, 40)}>{t}</p>
          ))}
        </div>
      );
    case 'list':
      return (
        <ul className="plain-list">
          {b.items.map((t) => (
            <li key={t.slice(0, 40)}>{t}</li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="steps">
          {b.items.map((s) => (
            <li key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.b}</p>
            </li>
          ))}
        </ol>
      );
    case 'chips':
      return (
        <ul className="chips">
          {b.items.map((t) => (
            <li key={t} className="mono">
              {t}
            </li>
          ))}
        </ul>
      );
    case 'cards': {
      const live = b.items
        .map((it) => ({ it, href: pathFor(it.id as PageId, c.locale) }))
        .filter((x) => x.href !== null);
      return (
        <div className="bcards">
          {live.map(({ it, href }) => (
            <Link href={href as string} key={it.id}>
              <span className="tag mono">{it.tag}</span>
              <span className="t">{it.title}</span>
              <span className="b">{it.blurb}</span>
              <span className="go mono">→</span>
            </Link>
          ))}
        </div>
      );
    }
    case 'table':
      return (
        <>
          <div className="tbl-wrap">
            <table className="btable">
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tbl-basis">{b.basis}</p>
        </>
      );
    case 'glossary':
      return (
        <dl className="gloss">
          {b.items.map((g) => (
            <div key={g.term} id={g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
              <dt>{g.term}</dt>
              <dd>{g.def}</dd>
            </div>
          ))}
        </dl>
      );
    case 'proof': {
      const cases = c.results.cases.filter((cs) => b.caseIds.includes(cs.id));
      return cases.length > 0 ? (
        <CaseCards cases={cases} cta={c.results.caseCta} locale={c.locale} />
      ) : (
        <p className="sub">{b.empty}</p>
      );
    }
  }
}

export default function BlockPageView({
  pageId,
  c,
  p,
}: {
  pageId: PageId;
  c: Content;
  p: BlockPage;
}) {
  const hero = (cta?: { label: string; to: string }) => {
    if (!cta) return undefined;
    if (cta.to.startsWith('#')) return { label: cta.label, href: cta.to };
    const href = pathFor(cta.to as PageId, c.locale);
    return href ? { label: cta.label, href } : undefined;
  };

  let band = 0;

  return (
    <>
      <Nav c={c} pageId={pageId} />

      <SubpageHero
        kicker={p.kicker}
        h1={p.h1}
        sub={p.sub}
        ctaPrimary={hero(p.ctaPrimary)}
        ctaSecondary={hero(p.ctaSecondary)}
        crumb={
          p.crumb
            ? { label: p.crumb.label, href: pathFor(p.crumb.id as PageId, c.locale) ?? requirePath('home', c.locale) }
            : undefined
        }
      />

      {p.blocks.map((b, i) => {
        if (b.kind === 'faq') {
          return <Faq key={i} label={b.label ?? ''} h2={b.h2} items={b.items} />;
        }
        if (b.kind === 'related') {
          return <Related key={i} h2={b.h2} items={b.items} locale={c.locale} />;
        }
        const dark = b.kind === 'proof';
        const tone = dark ? 'dark dotted' : band++ % 2 === 0 ? 'ivory' : 'stone';
        return (
          <section key={i} className={tone} id={b.kind === 'proof' ? 'results' : undefined}>
            <div className="wrap pad">
              <Head b={b} />
              <div className="block-body">
                <Body b={b} c={c} />
              </div>
            </div>
          </section>
        );
      })}

      <Contact c={c} />
      <Footer c={c} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBlockGraph(c, p, pageId)) }}
      />
    </>
  );
}
