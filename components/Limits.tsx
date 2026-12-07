import type { Content } from '@/content/types';

/* What the work does not do, in the same plain list on the home page and on
   About. Stating limits is part of the brand's evidence standard: a page that
   says where the service stops is easier to believe where it says it starts. */
export default function Limits({ c }: { c: Content }) {
  const l = c.limits;
  return (
    <section id="limits" className="stone">
      <div className="wrap pad">
        <div className="prose">
          <div className="sec-label">{l.label}</div>
          <div>
            <h2>{l.h2}</h2>
            <ul className="plain-list">
              {l.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
