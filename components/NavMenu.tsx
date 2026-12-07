'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface ResolvedItem {
  id: string;
  title: string;
  blurb?: string;
  href: string;
}

interface Props {
  home: string;
  lang: { en: string; sr: string; current: 'en' | 'sr' };
  services: { label: string; items: ResolvedItem[] };
  industries: { label: string; items: ResolvedItem[] };
  links: ResolvedItem[];
  cta: { label: string; href: string };
  menuOpen: string;
  menuClose: string;
}

type Open = 'services' | 'industries' | 'mobile' | null;

/* The header. Two dropdowns open on click, hover and keyboard focus; the
   plain links sit beside them; below the desktop width everything folds into
   one panel behind a Menu button. All the hrefs arrive resolved from the
   server component, so this file holds behaviour only and no routing. */
export default function NavMenu(p: Props) {
  const [open, setOpen] = useState<Open>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const close = () => setOpen(null);

  const menu = (key: 'services' | 'industries', m: { label: string; items: ResolvedItem[] }) => (
    <div
      className="menu"
      data-open={open === key || undefined}
      onMouseEnter={(e) => {
        if (window.matchMedia('(hover: hover)').matches) setOpen(key);
        void e;
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover)').matches) setOpen((o) => (o === key ? null : o));
      }}
    >
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open === key}
        aria-haspopup="true"
        onClick={() => setOpen(open === key ? null : key)}
      >
        {m.label}
        <i aria-hidden="true" />
      </button>
      <div className="menu-panel" role="menu" hidden={open !== key}>
        {m.items.map((it) => (
          <Link key={it.id} href={it.href} role="menuitem" onClick={close}>
            <span className="t">{it.title}</span>
            {it.blurb && <span className="b">{it.blurb}</span>}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <div className="nav" ref={root}>
      <div className="wrap nav-in">
        <Link className="logo" href={p.home} onClick={close}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <rect x="0" y="12" width="3.6" height="7" fill="#4E6B6C" />
            <rect x="5.6" y="8" width="3.6" height="11" fill="#8FB6A4" />
            <rect x="11.2" y="3.5" width="3.6" height="15.5" fill="#DDA34A" />
            <circle cx="17.9" cy="2.1" r="2.1" fill="#DDA34A" />
          </svg>
          indexa
        </Link>

        <nav className="nav-links" aria-label="Main">
          {menu('services', p.services)}
          {menu('industries', p.industries)}
          {p.links.map((l) => (
            <Link key={l.id} href={l.href}>
              {l.title}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <span className="lang mono">
            {p.lang.current === 'en' ? (
              <>
                <span className="on">EN</span>
                {' / '}
                <Link href={p.lang.sr} hrefLang="sr">
                  SR
                </Link>
              </>
            ) : (
              <>
                <Link href={p.lang.en} hrefLang="en">
                  EN
                </Link>
                {' / '}
                <span className="on">SR</span>
              </>
            )}
          </span>
          <Link className="btn btn-oncream btn-sm nav-cta" href={p.cta.href}>
            {p.cta.label}
          </Link>
          <button
            type="button"
            className="nav-burger mono"
            aria-expanded={open === 'mobile'}
            aria-controls="nav-mobile"
            onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}
          >
            {open === 'mobile' ? p.menuClose : p.menuOpen}
          </button>
        </div>
      </div>

      <div id="nav-mobile" className="nav-mobile" hidden={open !== 'mobile'}>
        <div className="wrap">
          <p className="grp mono">{p.services.label}</p>
          {p.services.items.map((it) => (
            <Link key={it.id} href={it.href} onClick={close}>
              {it.title}
            </Link>
          ))}
          <p className="grp mono">{p.industries.label}</p>
          {p.industries.items.map((it) => (
            <Link key={it.id} href={it.href} onClick={close}>
              {it.title}
            </Link>
          ))}
          <p className="grp mono">&nbsp;</p>
          {p.links.map((l) => (
            <Link key={l.id} href={l.href} onClick={close}>
              {l.title}
            </Link>
          ))}
          <Link className="btn btn-amber btn-sm" href={p.cta.href} onClick={close}>
            {p.cta.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
