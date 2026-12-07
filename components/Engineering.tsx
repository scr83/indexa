import type { Content } from '@/content/types';

/* Three short cards between the machine and the engagement lanes. They say
   what "engineering" means in practice without claiming a service line the
   site does not sell on its own: each one is a way the SEO work gets done. */
export default function Engineering({ c }: { c: Content }) {
  const e = c.engineering;
  return (
    <section id="engineering" className="ivory">
      <div className="wrap pad">
        <div className="sec-head">
          <div className="sec-label">{e.label}</div>
          <div>
            <h2>{e.h2}</h2>
            <p className="sub">{e.intro}</p>
          </div>
        </div>
        <div className="eng-cards">
          {e.cards.map((card) => (
            <div className="eng-card" key={card.title}>
              <span className="tag mono">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
