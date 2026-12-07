import Link from 'next/link';
import type { CodePanel } from '@/content/types';
import Scramble from './Scramble';

interface Props {
  kicker: string;
  h1: string;
  sub: string;
  lede?: string;
  ledeEmphasis?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  /** Pages without a panel (industries, company pages) get a single-column hero. */
  panel?: CodePanel;
  /** Rendered above the kicker when the page sits under an index. */
  crumb?: { label: string; href: string };
}

function HeroLink({ cta, cls }: { cta: { label: string; href: string }; cls: string }) {
  return cta.href.startsWith('#') ? (
    <a className={cls} href={cta.href}>
      {cta.label}
    </a>
  ) : (
    <Link className={cls} href={cta.href}>
      {cta.label}
    </Link>
  );
}

/* The same petrol band and code panel as the home hero, at a smaller
   headline size. Reusing the panel is deliberate: it is the element that
   carries the positioning, and it should appear wherever the argument is
   being made rather than only on the landing page. */
export default function SubpageHero(p: Props) {
  return (
    <div className="phero dotted">
      <div className="wrap">
        <div className={`phero-grid${p.panel ? '' : ' solo'}`}>
          <div>
            {p.crumb && (
              <a className="crumb mono" href={p.crumb.href}>
                ← {p.crumb.label}
              </a>
            )}
            <span className="kicker">{p.kicker}</span>
            <Scramble text={p.h1} />
            <p className="h1-sub">{p.sub}</p>
            {p.lede && (
              <p className="lede">
                {p.lede} {p.ledeEmphasis && <b>{p.ledeEmphasis}</b>}
              </p>
            )}
            <div className="cta-row">
              {p.ctaPrimary && <HeroLink cta={p.ctaPrimary} cls="btn btn-amber" />}
              {p.ctaSecondary && <HeroLink cta={p.ctaSecondary} cls="btn btn-oncream" />}
            </div>
          </div>

          {p.panel && (
          <div className="panel">
            <div className="panel-bar">
              <span className="file mono">
                <b>{p.panel.file}</b>
                {p.panel.fileNote}
              </span>
              <span className="chip mono">{p.panel.chip}</span>
            </div>
            <div className="code mono">
              {p.panel.lines.map((l, i) => (
                <div className={`ln${l.k ? ' ' + l.k : ''}`} key={i}>
                  <span className="n">{l.n}</span>
                  <span className="g">{l.g}</span>
                  <span className="t">{l.t}</span>
                </div>
              ))}
            </div>
          </div>
          )}

          {/* The note sits under the panel it explains rather than spanning
              the band, which also fills the right column instead of leaving
              it empty below a short panel. */}
          {p.panel && (
            <p className="phero-foot mono" style={{ gridColumn: 2, marginTop: 20 }}>
              {p.panel.foot}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
