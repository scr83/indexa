import type { Content, MenuItem } from '@/content/types';
import { pathFor, requirePath, toggleTarget, type PageId } from '@/lib/routes';
import NavMenu, { type ResolvedItem } from './NavMenu';

/* Resolves every menu entry against this locale's route table before it
   reaches the client component. A page that has no equivalent in the locale
   (international and programmatic SEO exist in English only) drops out of the
   menu rather than rendering as a dead link — the same rule the sibling
   links at the foot of each page follow. */
function resolve(items: MenuItem[], locale: 'en' | 'sr'): ResolvedItem[] {
  return items.flatMap((it) => {
    const href = pathFor(it.id as PageId, locale);
    return href ? [{ id: it.id, title: it.title, blurb: it.blurb, href }] : [];
  });
}

export default function Nav({ c, pageId }: { c: Content; pageId: PageId }) {
  const home = requirePath('home', c.locale);
  const toggle = toggleTarget(pageId, c.locale);

  const links: ResolvedItem[] = c.nav.links.flatMap((l) => {
    const href = pathFor(l.id as PageId, c.locale);
    return href ? [{ id: l.id, title: l.label, href }] : [];
  });

  return (
    <NavMenu
      home={home}
      lang={{
        current: c.locale,
        en: c.locale === 'en' ? home : toggle.path,
        sr: c.locale === 'sr' ? home : toggle.path,
      }}
      services={{ label: c.nav.menuServices, items: resolve(c.nav.menuItems.services, c.locale) }}
      industries={{ label: c.nav.menuIndustries, items: resolve(c.nav.menuItems.industries, c.locale) }}
      links={links}
      cta={{ label: c.nav.cta, href: requirePath(c.nav.ctaId as PageId, c.locale) }}
      menuOpen={c.nav.menuOpen}
      menuClose={c.nav.menuClose}
    />
  );
}
