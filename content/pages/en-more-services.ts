import type { ServicePage } from '../types';

/* English pages added from the site copy deck: the SEO audit, local SEO, AI
   visibility and the Santiago city page. They use the same ServicePage shape
   as the four service pages in en-services.ts, so ServicePageView renders them
   without a new component. */

const auditSeo: ServicePage = {
  locale: 'en',
  meta: {
    title: 'SEO audit in Chile: a diagnosis that ends in changes | Indexa',
    description:
      'SEO audit in Chile: crawl, Search Console, logs and rendering, with the changes in priority order and not just a list of findings.',
  },
  kicker: '01 · SEO audit',
  name: 'SEO audit',
  h1: 'SEO audit in Chile: a diagnosis that ends in changes.',
  sub: 'Crawl, Search Console, logs and the rendered site, read in a week. What comes out is a sequence of changes in priority order, not a spreadsheet of findings.',
  ctaPrimary: 'Free diagnosis',
  ctaSecondary: 'What it includes',
  panel: {
    file: 'audit',
    fileNote: '· order in which it gets fixed',
    chip: 'sequence',
    foot: 'Findings interact: fixing internal linking before canonicals means doing the linking twice. That is why the output is sequenced.',
    lines: [
      {
        n: '01',
        g: '+',
        t: 'indexing and canonical integrity',
        k: 'add',
      },
      {
        n: '02',
        g: '+',
        t: 'architecture and internal linking',
        k: 'add',
      },
      {
        n: '03',
        g: '+',
        t: 'rendering and Core Web Vitals',
        k: 'add',
      },
      {
        n: '04',
        g: ' ',
        t: 'cosmetic items: last, or not fixed at all',
      },
    ],
  },
  what: {
    label: 'what it is',
    h2: "What it is, and what it isn't.",
    paras: [
      "The prior diagnosis is free. An SEO audit is an ordered reading of why your site doesn't appear where it should: whether Google can reach your pages, which version it considers canonical, what it understands about each one, and what search demand you are not capturing.",
      'The diagnosis is the cheap part. A crawl, Search Console, the logs and the rendered DOM tell you what is wrong within a week. What takes time is deciding what to fix first, because the findings interact.',
      'Most audits end in a spreadsheet of findings, and the findings stay there because nobody on either side owns the implementation. This one ends with the change applied and verified, or with a set of changes your developer can apply without asking what I meant.',
    ],
  },
  does: {
    label: 'scope',
    h2: 'What the work actually covers.',
    intro:
      'All of this is included in any engagement. None of it is an add-on, and none of it is by itself a reason to hire anyone.',
    tiles: [
      {
        ix: '01.1',
        label: 'Full-site crawl and Search Console coverage',
      },
      {
        ix: '01.2',
        label: "Indexing: what is in, what isn't, and why",
      },
      {
        ix: '01.3',
        label: 'Canonicals, duplicates and redirects',
      },
      {
        ix: '01.4',
        label: 'Architecture and internal linking',
      },
      {
        ix: '01.5',
        label: 'Rendering and JavaScript dependency',
      },
      {
        ix: '01.6',
        label: 'Speed and Core Web Vitals in field data',
      },
      {
        ix: '01.7',
        label: 'Keyword research and search intent',
      },
      {
        ix: '01.8',
        label: 'Declared baseline, with comparable periods',
      },
    ],
  },
  deliver: {
    label: 'what you receive',
    h2: 'A sequence, not a backlog.',
    paras: [
      'The deliverable is a list of changes in the order they need to be applied. Each one states what to change, why it goes before the next, how to verify it afterwards, and whether it can be reverted separately.',
      'If there is a repository, the work arrives as one pull request per fix. If there isn\'t (a hosted platform, an agency that owns the build, a CMS with no version control), it arrives as a precisely written set of changes. Nothing in that document says "optimise" or "improve".',
      'The audit leaves the baseline in Search Console, with periods of equal length, so that before and after can be measured.',
    ],
  },
  proof: {
    label: 'evidence',
    h2: 'Where this has been done.',
    intro: 'Two engagements that started from a diagnosis.',
    caseIds: ['case-legal', 'case-saas'],
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'How much does the audit cost?',
        a: "The diagnosis is free. If we work together, the full audit is built on that base and in general I don't charge for it separately.",
      },
      {
        q: 'How long does an audit take?',
        a: 'The diagnosis is read in a week. What takes longer is applying the changes, and that depends on who implements and how many there are.',
      },
      {
        q: 'Do you deliver a report or the changes?',
        a: 'I deliver the changes. If I have access to the repository, as pull requests, one per fix. If not, as a documented set of changes, with the reason and the way to verify each one.',
      },
      {
        q: 'What happens if the site has no technical problems?',
        a: "I tell you. If the site indexes cleanly and simply has nothing worth ranking, technical work won't produce traffic, and it is better to say so than to sell it.",
      },
      {
        q: 'Do you need access to our code?',
        a: 'No. With access it is faster and cheaper. Without access, the same fixes arrive as a documented set of changes that your developer or your platform applies.',
      },
    ],
  },
  related: {
    h2: 'Related',
    items: [
      {
        id: 'technical-seo',
        title: 'Technical SEO',
        blurb: 'When the diagnosis points to crawling, indexing or rendering.',
      },
      {
        id: 'international-seo',
        title: 'International SEO',
        blurb: 'When the same work has to hold across several markets.',
      },
      {
        id: 'seo-consulting',
        title: 'SEO consulting',
        blurb: 'When you have people to implement and you need the direction.',
      },
    ],
  },
  ctaPrimaryTo: 'diagnosis',
};

const localSeo: ServicePage = {
  locale: 'en',
  meta: {
    title: 'Local SEO in Chile: Google Business Profile and city pages | Indexa',
    description:
      'Local SEO in Chile: Google Business Profile, reviews, data consistency, and pages per service and city with real demand.',
  },
  kicker: '03 · Local SEO',
  name: 'Local SEO',
  h1: 'Local SEO in Chile: showing up when people search nearby.',
  sub: 'Google Business Profile, reviews, consistent data, and pages per service and city. The base is the same as in the rest of SEO: the site can be crawled and every page answers one intent.',
  ctaPrimary: 'Free diagnosis',
  ctaSecondary: 'What it includes',
  panel: {
    file: 'schema/local-business.json',
    fileNote: '· illustrative example',
    chip: 'example',
    foot: 'Local markup only helps if it matches what the page says and what the Business Profile says. Name, address and phone have to be identical everywhere.',
    lines: [
      {
        n: '01',
        g: ' ',
        t: '"@type": "LocalBusiness",',
      },
      {
        n: '02',
        g: '−',
        t: '"areaServed": "Chile",',
        k: 'del',
      },
      {
        n: '02',
        g: '+',
        t: '"areaServed": ["Santiago", "Valparaíso", "Concepción"],',
        k: 'add',
      },
      {
        n: '03',
        g: '+',
        t: '"sameAs": ["Google profile", "LinkedIn"],',
        k: 'add',
      },
      {
        n: '04',
        g: ' ',
        t: '"telephone": "+56 …"',
      },
    ],
  },
  what: {
    label: 'what it is',
    h2: 'Two halves: what lives off the site and what lives on it.',
    paras: [
      'Local SEO is the work of appearing in searches with geographic intent: "lawyer in Providencia", "mechanic in Concepción", the map results, and the pages on your site that answer for a city or an area.',
      'One half lives off the site: the Google Business Profile, reviews, and your name, address and phone being identical in every directory. The other half lives on the site: one page per service and per city where there is real demand, with its own content and not a template with the city name swapped.',
      'That last sentence matters. Duplicating a page for every district produces near-duplicates and wasted crawling, not rankings. If a city has no demand, it gets no page.',
    ],
  },
  does: {
    label: 'scope',
    h2: 'What the work actually covers.',
    intro:
      'All of this is included in any engagement. Local SEO is not sold separately from a site that can be crawled.',
    tiles: [
      {
        ix: '03.1',
        label: 'Google Business Profile: categories, services, photos and posts',
      },
      {
        ix: '03.2',
        label: 'Name, address and phone consistency across directories',
      },
      {
        ix: '03.3',
        label: 'Review strategy and replies',
      },
      {
        ix: '03.4',
        label: 'Pages per service and per city, each with its own intent',
      },
      {
        ix: '03.5',
        label: 'Local business structured data',
      },
      {
        ix: '03.6',
        label: 'Brand and business-name searches',
      },
      {
        ix: '03.7',
        label: 'Measurement: calls, directions and queries from the profile',
      },
      {
        ix: '03.8',
        label: 'A read of local competitors on the map',
      },
    ],
  },
  deliver: {
    label: 'what you receive',
    h2: 'Pages with a reason to exist, and a profile that matches them.',
    paras: [
      'You receive the list of cities and services where there is demand, which page should answer each one, and what gets discarded. Pages are written for an intent, not for a combination.',
      'The profile is adjusted against what the site says, with the changes written precisely and in the order in which they are best applied. There is a measured before and after, with periods of equal length.',
    ],
  },
  proof: {
    label: 'evidence',
    h2: 'Where this has been done.',
    intro: 'Two engagements in Chile, one of them in a regulated category.',
    caseIds: ['case-legal'],
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'Does local SEO work if I sell across all of Chile?',
        a: 'It depends on where the demand is. If the search has geographic intent, yes. If the buyer searches for the product without a city, the work is in the product or service pages, not in the map.',
      },
      {
        q: 'How many city pages make sense?',
        a: 'The ones with real demand and something different to say. One page per district with the same text adds nothing: it creates duplicates. I prefer few and good.',
      },
      {
        q: 'Do reviews matter?',
        a: "They matter for the map and for anyone choosing between two options. I don't buy them or fabricate them, and I don't recommend doing so. What can be done is to ask for them properly and answer them.",
      },
      {
        q: 'Can local SEO replace Google Ads?',
        a: "In one published case, a law firm cut its Google Ads spend by 90% with enquiry volume sustained, according to the client itself. I don't promise it for your case: it depends on competition and on the starting point.",
      },
    ],
  },
  related: {
    h2: 'Related',
    items: [
      {
        id: 'audit-seo',
        title: 'SEO audit',
        blurb: 'The prior diagnosis that sets what gets fixed first.',
      },
      {
        id: 'technical-seo',
        title: 'Technical SEO',
        blurb: 'The foundations that local pages have to rest on.',
      },
      {
        id: 'industry-legal',
        title: 'Law firms',
        blurb: 'A regulated category where competitors buy the same clicks.',
      },
    ],
  },
  ctaPrimaryTo: 'diagnosis',
};

const aiVisibility: ServicePage = {
  locale: 'en',
  meta: {
    title: 'AI visibility: appearing in Google and assistant answers | Indexa',
    description:
      "AI visibility: structured data, entities and pages readable without JavaScript, with a measurement that says what can be measured and what can't.",
  },
  kicker: '05 · AI visibility',
  name: 'AI visibility',
  h1: 'AI visibility: what Google and the assistants read before they cite you.',
  sub: "Structured data, entities, and pages that can be read without running JavaScript. And a measurement that says clearly what can be measured and what can't.",
  ctaPrimary: 'Free diagnosis',
  ctaSecondary: 'What it includes',
  panel: {
    file: 'app/layout.tsx',
    fileNote: '· entity graph',
    chip: 'example',
    foot: 'An assistant cites what it can associate with an entity. The markup links organisation, person, service and questions with the same identifiers.',
    lines: [
      {
        n: '01',
        g: ' ',
        t: '"@graph": [',
      },
      {
        n: '02',
        g: '+',
        t: '{ "@type": "Organization", "@id": "…/#org" },',
        k: 'add',
      },
      {
        n: '03',
        g: '+',
        t: '{ "@type": "Person", "worksFor": { "@id": "…/#org" } },',
        k: 'add',
      },
      {
        n: '04',
        g: '+',
        t: '{ "@type": "Service", "provider": { "@id": "…/#org" } },',
        k: 'add',
      },
      {
        n: '05',
        g: '+',
        t: '{ "@type": "FAQPage", "mainEntity": [ … ] }',
        k: 'add',
      },
      {
        n: '06',
        g: ' ',
        t: ']',
      },
    ],
  },
  what: {
    label: 'what it is',
    h2: "What can be measured today, and what can't.",
    paras: [
      "AI assistants and Google's AI features read the same site as the search engine, with less patience. If a page needs JavaScript to show its content, or if the organisation and the service are not declared as entities, the answer that gets assembled doesn't include you.",
      "What can be measured is appearance in Google's generative-AI features, which Search Console reports in beta. What cannot be measured with that source is ChatGPT, Perplexity or other assistants, and I state that instead of estimating it.",
      "The same technical and multilingual work from the SaaS case is the source of that data: 84,951 impressions inside Google's AI answers between 18 May and 4 December 2026.",
    ],
  },
  does: {
    label: 'scope',
    h2: 'What the work actually covers.',
    intro:
      "All of this rests on the technical work. If the site doesn't index well, it doesn't appear in AI answers either.",
    tiles: [
      {
        ix: '05.1',
        label: "Baseline of appearances in Google's AI features",
      },
      {
        ix: '05.2',
        label: 'Structured data and entity graph',
      },
      {
        ix: '05.3',
        label: 'Reading the pages without running JavaScript',
      },
      {
        ix: '05.4',
        label: 'Crawler access: robots.txt and blocks',
      },
      {
        ix: '05.5',
        label: 'Pages that answer specific questions, answer first',
      },
      {
        ix: '05.6',
        label: 'Entity consistency between the site and external profiles',
      },
      {
        ix: '05.7',
        label: 'Measurement per market and per language',
      },
      {
        ix: '05.8',
        label: 'What cannot be measured, declared',
      },
    ],
  },
  deliver: {
    label: 'what you receive',
    h2: 'A baseline, a graph that validates, and an honest reading.',
    paras: [
      "You receive the current state: which pages read without JavaScript, which entities are declared, what blocks crawlers, and what already appears in Google's AI features.",
      'The changes arrive like any other technical work: one pull request per fix, or a documented set of changes, with the way to verify them.',
      'Measurement uses periods of equal length and states which source reports each figure.',
    ],
  },
  proof: {
    label: 'evidence',
    h2: 'Where this has been done.',
    intro: 'The same work from the SaaS case is the source of this panel.',
    caseIds: [],
    aiPanel: true,
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'Can I measure whether ChatGPT cites me?',
        a: "Not with Search Console, which reports only Google's AI Overviews and AI Mode. Other tools exist that sample prompts; I treat them as a sample and say so, not as a complete measurement.",
      },
      {
        q: 'Do I need an llms.txt file?',
        a: 'It is an optional file and there is no solid evidence that it changes whether you get cited. What gets verified comes first: the page reads without JavaScript, robots.txt does not block the crawlers you want, and the entities are declared.',
      },
      {
        q: 'Does this replace traditional SEO?',
        a: "No. The AI features read the same site. If the site doesn't index well, it doesn't appear there either, which is why the technical work comes first.",
      },
    ],
  },
  related: {
    h2: 'Related',
    items: [
      {
        id: 'technical-seo',
        title: 'Technical SEO',
        blurb: 'The foundations that condition everything else.',
      },
      {
        id: 'international-seo',
        title: 'International SEO',
        blurb: 'The markets where the AI answers appear.',
      },
      {
        id: 'audit-seo',
        title: 'SEO audit',
        blurb: 'The diagnosis that sets what gets fixed first.',
      },
    ],
  },
  ctaPrimaryTo: 'diagnosis',
};

const agenciaSeoSantiago: ServicePage = {
  locale: 'en',
  meta: {
    title: 'SEO agency in Santiago: technical, not report-based | Indexa',
    description:
      'SEO agency in Santiago for Chilean companies that sell inside and outside the country. Technical work implemented in the code, with verifiable cases.',
    ogTitle: 'SEO agency in Santiago — technical, not report-based',
    ogDescription:
      'Technical SEO implemented for Chilean companies, with Search Console figures and declared comparison periods.',
  },
  kicker: '05 · Santiago',
  name: 'SEO agency in Santiago',
  h1: 'SEO agency in Santiago, with the technical work included.',
  sub: 'For Chilean companies that sell here, abroad, or both — with the fix applied and not just described.',
  lede: 'The Chilean SEO market mostly sells reports and monthly summaries. That is cheaper to produce than to implement, and it explains why so many companies have been paying for SEO for years without anything structural changing on their site.',
  ledeEmphasis: 'Here the deliverable is the change, not the document that describes it.',
  ctaPrimary: 'Review your site',
  ctaSecondary: 'See the cases',
  panel: {
    file: 'app/[region]/[comuna]/page.tsx',
    fileNote: '· 346 district pages, 41 with their own content',
    chip: 'diagnosed',
    foot: 'Generating one page per district is the most common template in Chilean local SEO, and the one that most often ends with 88% of the site competing against itself for nothing.',
    lines: [
      {
        n: '04',
        g: ' ',
        t: 'const comunas = await db.comunas.findMany();',
      },
      {
        n: '05',
        g: '−',
        t: '  return comunas.map((c) => ({ comuna: c.slug }));',
        k: 'del',
      },
      {
        n: '06',
        g: '+',
        t: "  // 305 of 346 districts don't have a single registered",
        k: 'add',
      },
      {
        n: '07',
        g: '+',
        t: "  // professional: the page exists, the content doesn't.",
        k: 'add',
      },
      {
        n: '08',
        g: '+',
        t: '  return comunas.filter((c) => c._count.profesionales > 0)',
        k: 'add',
      },
      {
        n: '09',
        g: '+',
        t: '    .map((c) => ({ comuna: c.slug }));',
        k: 'add',
      },
      {
        n: '10',
        g: ' ',
        t: '}',
      },
    ],
  },
  what: {
    label: 'what it is',
    h2: 'The same work, with the local market in mind.',
    paras: [
      'An important share of Chilean companies looking for SEO have the same problem: a site built by a design agency, a migration nobody checked from a search point of view, and pages that Google indexes halfway. None of that is fixed by publishing more articles.',
      'The work is the same as described in the rest of this site — indexing, canonicals, architecture, Core Web Vitals, migrations — with two practical differences: the time zone matches, and the conversation about budgets and timelines happens in the context of the local market instead of being converted from euros.',
      'For companies that export, and in Chile there are many, the search problem is normally not in Spanish. There the work moves to international SEO, and it is worth knowing that before investing six months optimising the wrong market.',
    ],
  },
  does: {
    label: 'scope',
    h2: 'What the work actually covers.',
    intro: 'The same as in any other market, plus what the local market needs most often.',
    tiles: [
      {
        ix: '05.1',
        label: 'Indexing and coverage diagnosis',
      },
      {
        ix: '05.2',
        label: 'Rescue of badly executed migrations',
      },
      {
        ix: '05.3',
        label: 'Local SEO and Google Business Profile',
      },
      {
        ix: '05.4',
        label: 'Cannibalisation between district and region pages',
      },
      {
        ix: '05.5',
        label: 'Architecture and internal linking',
      },
      {
        ix: '05.6',
        label: 'Core Web Vitals on local hosting',
      },
      {
        ix: '05.7',
        label: 'Structured data for local business',
      },
      {
        ix: '05.8',
        label: 'Move into export markets when it applies',
      },
    ],
  },
  deliver: {
    label: 'what you receive',
    h2: 'The change applied, and the way to verify it.',
    paras: [
      'If there is a repository, the work arrives as a pull request per fix. If the site is on WordPress with an agency in charge of maintenance, it arrives as a set of changes written precisely enough for that agency to apply without interpreting.',
      'In both cases there is a before-and-after measurement in Search Console, with periods of equal length. If someone shows you a percentage without telling you which period it is compared against, that is the first question worth asking.',
    ],
  },
  proof: {
    label: 'evidence',
    h2: 'Where this has been done.',
    intro: 'A Chilean law firm, and an exporter selling to six markets.',
    caseIds: ['case-legal', 'case-food'],
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'Do you only work with companies in Santiago?',
        a: 'No. Most of the work is remote and the site doesn\'t know where your office is. This page exists because "SEO agency Santiago" is the term people search for, not because location changes the work. There are clients in the regions and outside Chile.',
      },
      {
        q: 'How much does it cost and how long does it take?',
        a: 'Three ways of working: one specific thing that gets solved and delivered, with fixed scope and deadline; running all of the SEO, monthly, with a twelve-month minimum; and guiding your team, monthly. The price is set after assessing the scope, because it depends on the state of the site and how many markets there are. Most start with the first, because it has an end and you can see what it produced.',
      },
      {
        q: 'We already have an agency. Does this still help?',
        a: "Yes, and it is usually the consulting engagement. A second opinion on what your current agency proposes, or an independent audit before a migration, costs far less than discovering the problem six months later. You don't need to change provider for someone to review the work.",
      },
    ],
  },
  related: {
    h2: 'Related',
    items: [
      {
        id: 'technical-seo',
        title: 'Technical SEO',
        blurb: 'The detail of what the technical work covers and in what order it is done.',
      },
      {
        id: 'international-seo',
        title: 'International SEO',
        blurb: 'When the company exports and the search problem is not in Spanish.',
      },
      {
        id: 'seo-consulting',
        title: 'SEO consulting',
        blurb: 'When there is already a team or agency and what is missing is direction.',
      },
    ],
  },
  ctaSecondaryTo: '#results',
};

export const enMoreServices = {
  'audit-seo': auditSeo,
  'local-seo': localSeo,
  'ai-visibility': aiVisibility,
  'agencia-seo-santiago': agenciaSeoSantiago,
} as const;
