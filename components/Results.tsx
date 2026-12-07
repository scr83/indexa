import type { Content } from '@/content/types';
import CaseCards from './CaseCards';
import AiPanel from './AiPanel';

const SAGE = '#8FB6A4';

export default function Results({ c }: { c: Content }) {
  const f = c.results.featured;

  return (
    <section id="results" className="dark dotted">
      <div className="wrap pad">
        <div className="sec-head">
          <div className="sec-label">{c.results.label}</div>
          <div>
            <h2>{c.results.h2}</h2>
            <p className="sub">{c.results.intro}</p>
          </div>
        </div>

        <CaseCards cases={c.results.cases} cta={c.results.caseCta} locale={c.locale} />

        <div className="featured">
          <p className="sector">{f.sector}</p>
          <div className="featured-grid">
            <div className="delta">
              <span className="from mono">{f.from}</span>
              <span className="arw mono">→</span>
              <span className="to mono" style={{ color: SAGE }}>
                {f.to}
              </span>
            </div>
            <div>
              <h3>{f.title}</h3>
              <p className="lab">{f.label}</p>
              <p className="lab fell">{f.note}</p>
              <p className="basis mono">{f.basis}</p>
            </div>
          </div>
        </div>

        <AiPanel ai={c.results.ai} />
      </div>
    </section>
  );
}
