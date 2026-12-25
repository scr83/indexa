/* Shape of the site copy. Both locales must satisfy this, so a missing
   Serbian string is a type error rather than an English string leaking
   into the Serbian page. */

export type Locale = 'en' | 'sr';

export interface Tile {
  ix: string;
  label: string;
}

export interface ServiceBand {
  tier: string;
  title: string;
  note: string;
  tiles: Tile[];
  /** PageId of the service page this band argues for, when one exists in
      this locale. The band head renders a link to it; a band whose page is
      absent in this locale simply renders without one. */
  pageId?: string;
}

export interface DirectionCard {
  from: string;
  to: string;
  title: string;
  body: string;
}

export interface Lane {
  title: string;
  who: string;
  entryBadge?: string;
  shape: string;
  shapeFinite?: boolean;
  barSelf: number;
  barClient: number;
  barFade?: boolean;
  keyLeft: string;
  keyRight: string;
  keyRightSage?: boolean;
  desc: string;
  descEmphasis?: string;
  chips: string[];
  /* Prices were removed from the site on 2026-11-30. The fields stay
     optional so a lane can carry one again without a schema change. */
  price?: string;
  unit?: string;
  unitPlaceholder?: boolean;
  /** PageId of the service page this lane maps onto, when one exists. */
  pageId?: string;
}

export interface CaseStudy {
  /** PageId of the full case page this card links to. */
  id: string;
  sector: string;
  from: string;
  to: string;
  title: string;
  basis: string;
  /** descending metric — a fall is the win, so it renders in sage */
  inverted?: boolean;
  spark: string;
}

export interface MenuItem {
  id: string;
  title: string;
  blurb: string;
}

export interface FeaturedResult {
  sector: string;
  title: string;
  from: string;
  to: string;
  label: string;
  /** The metric that fell, published with its reason. */
  note: string;
  basis: string;
}

/* The AI-visibility panel reports exported Search Console data for one
   engagement. It deliberately states what it does not measure — Search
   Console sees Google's AI Overviews and AI Mode and nothing else — which
   is why the panel is credible where a three-engine bar chart would not be. */
export interface AiPanel {
  source: string;
  sourceBold: string;
  beta: string;
  who: string;
  stats: { big: string; unit: string }[];
  chartLabel: string;
  axis: [string, string, string];
  foot: string;
}

export interface LogLine {
  ts: string;
  text: string;
}

export interface Content {
  locale: Locale;
  htmlLang: string;
  path: string;
  altPath: string;

  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogLocale: string;
    ogLocaleAlt: string;
  };


  /* The header: two dropdowns, a run of plain links and one button. Every
     target is a page id, so each locale's own route table decides the URL. */
  nav: {
    cta: string;
    ctaId: string;
    menuServices: string;
    menuIndustries: string;
    menuItems: { services: MenuItem[]; industries: MenuItem[] };
    links: { id: string; label: string }[];
    menuOpen: string;
    menuClose: string;
  };

  hero: {
    kicker: string;
    h1: string;
    sub: string;
    lede: string;
    ledeEmphasis: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metaLine: string;
    metaLineBold: string;
    /** Second meta line under the hero: experience and certifications. */
    credentialsBold: string;
    credentials: string;
    panelFile: string;
    panelFileNote: string;
    panelChip: string;
    panelStat: string;
    panelFoot: string;
  };

  pipeline: string[];

  approach: {
    label: string;
    h2: string;
    paras: string[];
    tableHeadLeft: string;
    tableHeadRight: string;
    rows: [string, string][];
  };

  services: {
    label: string;
    h2: string;
    intro: string;
    /** Contextual link to the local agency page. */
    localNote: string;
    localLink: string;
    bands: ServiceBand[];
    bandCta: string;
  };

  multilingual: {
    label: string;
    h2: string;
    paras: string[];
    matrixBar: string;
    legend: [string, string, string];
    langs: string[];
    langsSecondary: string;
    directions: DirectionCard[];
  };

  machine: {
    label: string;
    h2: string;
    intro: string;
    dagBar: string;
    dagFoot: string;
    dagLabels: {
      input: string; machine: string; gate: string; output: string;
      crawl: string; gsc: string; logs: string;
      parse: string; diff: string; entities: string;
      reviewA: string; reviewB: string;
      pr: string; changeSet: string;
      modelAssisted: string; everyChange: string; withRepo: string; withoutRepo: string;
      caption: string;
    };
    logRun: string;
    logLive: string;
    logElapsed: string;
    logLines: LogLine[];
  };

  work: { label: string; h2: string; intro: string; lanes: Lane[]; laneCta: string };

  results: {
    label: string;
    h2: string;
    intro: string;
    cases: CaseStudy[];
    /** Link text on each case card through to its full case page. */
    caseCta: string;
    /** A shorter published result with no case page of its own. */
    featured: FeaturedResult;
    ai: AiPanel;
  };

  /** "When SEO needs engineering" — sits between the machine and the lanes. */
  engineering: { label: string; h2: string; intro: string; cards: { tag: string; title: string; body: string }[] };

  /** "What I don't do" — sits between the tooling band and the contact band. */
  limits: { label: string; h2: string; items: string[] };

  tools: {
    label: string;
    h2: string;
    paras: string[];
    cta: string;
    graphBar: string;
    caps: [string, string][];
  };

  contact: { label: string; h2: string; body: string; email: string; linkedin: string; copied: string };

  footer: {
    left: string;
    regNumber: string;
    email: string;
    industriesLabel: string;
    industries: { id: string; label: string }[];
    allResults: string;
    companyLabel: string;
    company: { id: string; label: string }[];
  };
}

/* ───────────────────────── subpages ─────────────────────────
   Service and case pages share the home page's visual vocabulary — the
   diff panel, the tiles, the case cards, the engagement lanes — so these
   types describe content for components that already exist rather than
   introducing a second design language. */

export interface PageMetaCopy {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}

export interface Prose {
  label?: string;
  h2: string;
  paras: string[];
}

export interface DiffLine {
  n: string;
  g: ' ' | '−' | '+';
  t: string;
  k?: 'add' | 'del';
}

export interface CodePanel {
  file: string;
  fileNote: string;
  chip: string;
  lines: DiffLine[];
  foot: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface RelatedItem {
  /** PageId, kept as a string here so content files don't import lib/. */
  id: string;
  title: string;
  blurb: string;
}

export interface ServicePage {
  locale: Locale;
  meta: PageMetaCopy;
  kicker: string;
  /** Short service name for band heads and cross-links — not the H1, which
      is a sentence and reads as duplication when repeated mid-page. */
  name: string;
  h1: string;
  sub: string;
  lede?: string;
  ledeEmphasis?: string;
  ctaPrimary: string;
  /** Where the primary button goes: '#contact' (default) or a page id. */
  ctaPrimaryTo?: string;
  ctaSecondary: string;
  /** Where the secondary button goes: '#scope' (default), an anchor or a page id. */
  ctaSecondaryTo?: string;
  panel: CodePanel;
  what: Prose;
  does: { label: string; h2: string; intro: string; tiles: Tile[] };
  deliver: Prose;
  proof: {
    label: string;
    h2: string;
    intro: string;
    caseIds: string[];
    /** Render the Search Console AI-visibility panel in place of case cards. */
    aiPanel?: boolean;
  };
  faq: { label: string; h2: string; items: Faq[] };
  related: { h2: string; items: RelatedItem[] };
}

export interface CaseFigure {
  label: string;
  before: string;
  after: string;
  /** A fall that is the win — average position, ad spend. Renders in sage. */
  inverted?: boolean;
  /** A figure that moved but is neither a win nor a loss on its own, such as
      CTR falling because impressions grew faster than clicks. Renders in
      plain cream: colouring it sage would read as a win it is not, and amber
      would read as growth. */
  neutral?: boolean;
}

export interface CasePage {
  locale: Locale;
  meta: PageMetaCopy;
  kicker: string;
  h1: string;
  lede: string;
  headline: { from: string; to: string; label: string; inverted?: boolean; spark: string };
  figuresLabel: string;
  figures: CaseFigure[];
  figuresHead: [string, string, string];
  basis: string;
  sections: Prose[];
  services: { h2: string; intro: string; ids: string[] };
  others: { h2: string };
  backToIndex: string;
}

export interface ResultsIndexPage {
  locale: Locale;
  meta: PageMetaCopy;
  kicker: string;
  h1: string;
  lede: string;
  cardCta: string;
  note: string;
}


/* ───────────────────── block pages ─────────────────────
   Industry pages and the company and editorial pages (About, Pricing,
   Diagnosis, Field notes, the CTR note, the Glossary) share one composition:
   a hero without a code panel, then a run of typed blocks. Content decides
   the order, so a page that needs a table before its prose says so in data
   rather than in a new component. */

export interface BlockHead {
  label?: string;
  h2: string;
  intro?: string;
}

export type Block =
  | ({ kind: 'prose'; paras: string[] } & BlockHead)
  | ({ kind: 'list'; items: string[] } & BlockHead)
  | ({ kind: 'steps'; items: { t: string; b: string }[] } & BlockHead)
  | ({ kind: 'chips'; items: string[] } & BlockHead)
  | ({
      kind: 'cards';
      items: { tag: string; title: string; blurb: string; id: string }[];
    } & BlockHead)
  | ({ kind: 'table'; head: string[]; rows: string[][]; basis: string } & BlockHead)
  | ({ kind: 'glossary'; items: { term: string; def: string }[] } & BlockHead)
  | ({
      kind: 'proof';
      caseIds: string[];
      /** Shown instead of case cards when there is nothing to show yet. */
      empty?: string;
    } & BlockHead)
  | ({ kind: 'faq'; items: Faq[] } & BlockHead)
  | { kind: 'related'; h2: string; items: RelatedItem[] };

export interface HeroCta {
  label: string;
  /** A page id, or '#contact' / '#questions' for an anchor on the page. */
  to: string;
}

export interface BlockPage {
  locale: Locale;
  meta: PageMetaCopy;
  kicker: string;
  /** Short name for breadcrumbs and the footer columns. */
  name: string;
  h1: string;
  sub: string;
  ctaPrimary?: HeroCta;
  ctaSecondary?: HeroCta;
  /** Breadcrumb parent, as a page id with its label in this locale. */
  crumb?: { id: string; label: string };
  /** Schema.org type for the page: industry pages are services, notes are
      articles, the rest are plain web pages. */
  schema: 'service' | 'article' | 'about' | 'page' | 'collection';
  blocks: Block[];
}
