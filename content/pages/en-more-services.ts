import type { ServicePage } from '../types';

/* English pages added from the site copy deck: the SEO audit, local SEO, AI
   visibility and the Belgrade agency page. They use the same ServicePage shape
   as the four service pages in en-services.ts, so ServicePageView renders them
   without a new component. */

const auditSeo: ServicePage = {
  locale: 'en',
  meta: {
    title: 'SEO audit in Serbia: a diagnosis that ends in changes | Indexa',
    description:
      'SEO audit in Serbia: crawl, Search Console, logs and rendering, with the changes in priority order and not just a list of findings.',
  },
  kicker: '01 · SEO audit',
  name: 'SEO audit',
  h1: 'SEO audit in Serbia: a diagnosis that ends in changes.',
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
      {
        id: 'post-analysis',
        title: 'Website SEO analysis',
        blurb: 'What an analysis covers, what a tool cannot see and the order for reading the results.',
      },
    ],
  },
  ctaPrimaryTo: 'diagnosis',
};

const localSeo: ServicePage = {
  locale: 'en',
  meta: {
    title: 'Local SEO in Serbia: Google Business Profile and city pages | Indexa',
    description:
      'Local SEO in Serbia: Google Business Profile, reviews, data consistency, and pages per service and city with real demand.',
  },
  kicker: '03 · Local SEO',
  name: 'Local SEO',
  h1: 'Local SEO in Serbia: showing up when people search nearby.',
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
        t: '"areaServed": "Serbia",',
        k: 'del',
      },
      {
        n: '02',
        g: '+',
        t: '"areaServed": ["Beograd", "Novi Sad", "Niš"],',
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
      'Local SEO is the work of appearing in searches with geographic intent: "lawyer in Vračar", "car mechanic in Niš", the map results, and the pages on your site that answer for a city or an area.',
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
    intro: 'An engagement in a regulated category, with a law firm.',
    caseIds: ['case-legal'],
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'Does local SEO work if I sell across all of Serbia?',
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
      {
        id: 'post-gbp',
        title: 'Google Business Profile',
        blurb: 'Address, service area and NAP when customers are not served at your premises.',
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

const seoAgencyBelgrade: ServicePage = {
  locale: 'en',
  meta: {
    title: 'SEO agency in Belgrade: engineering-led, not report-based | Indexa',
    description:
      'SEO agency in Belgrade that works through code, not reports. Technical SEO, multilingual SEO and automation for companies where search traffic carries sales. Registration no. 68602106.',
    ogTitle: 'SEO agency in Belgrade: engineering-led',
    ogDescription:
      'Technical and multilingual SEO from Belgrade, implemented in code and not handed over as a list of recommendations.',
  },
  kicker: '02 · Belgrade',
  name: 'SEO agency in Belgrade',
  h1: 'SEO agency in Belgrade that works through code.',
  sub: 'Registered in Serbia, working in English, Spanish and Serbian. Fixes arrive as changes in the code, not as a list of recommendations.',
  lede: 'In this market most offers look the same: a package, a monthly report and a promise about rankings.',
  ledeEmphasis: 'Here the difference shows in what comes out at the end.',
  ctaPrimary: 'Free diagnosis',
  ctaSecondary: 'See the results',
  ctaPrimaryTo: 'diagnosis',
  ctaSecondaryTo: '#results',
  panel: {
    file: 'app/layout.tsx',
    fileNote: ' · a Serbian site with no language tag',
    chip: 'implemented',
    foot: 'A finding that repeats on sites built from foreign templates: the content is in Serbian and the document itself claims to be in English.',
    lines: [
      { n: '06', g: ' ', t: 'export default function Layout({ children }) {' },
      { n: '07', g: '−', t: '  return <html lang="en">{children}</html>;', k: 'del' },
      { n: '08', g: '+', t: '  // The site is in Serbian and was reporting itself as English.', k: 'add' },
      { n: '09', g: '+', t: '  // The language tag matters to search and to screen readers.', k: 'add' },
      { n: '10', g: '+', t: '  return <html lang="sr-Latn">{children}</html>;', k: 'add' },
      { n: '11', g: ' ', t: '}' },
    ],
  },
  what: {
    label: 'what is different',
    h2: 'Three things that are not billed separately.',
    paras: [
      'First, the fix is applied. A technical review that ends in a spreadsheet of findings is not finished work: the findings wait, because nobody owns the implementation. Here the change arrives as code in your repository or as a documented set of changes your developer applies and verifies.',
      'Second, the languages are read directly. I work in English, Spanish and Serbian without a translation agency in the middle. That matters because search intent does not carry from one language to another: the highest-volume term in Spanish is rarely a translation of the English one, and in Serbian the commercial and the informational query are often the same word with a different modifier.',
      'Third, the numbers can be checked. Every figure in the case studies comes from exported Search Console data and compares periods of equal length. Six months compared with five is how a percentage gets manufactured, and it is the first thing to check in any proposal, including this one.',
    ],
  },
  does: {
    label: 'scope',
    h2: 'What goes into every engagement.',
    intro:
      'The basics are standard and included. They are not a reason to hire anyone, but nothing else works without them.',
    tiles: [
      { ix: '02.1', label: 'Technical review and crawl diagnostics' },
      { ix: '02.2', label: 'Keyword research and search intent' },
      { ix: '02.3', label: 'On-page: titles, structure, internal links' },
      { ix: '02.4', label: 'Content guidelines and editorial direction' },
      { ix: '02.5', label: 'Link profile and digital PR' },
      { ix: '02.6', label: 'Local SEO and Google Business Profile' },
      { ix: '02.7', label: 'Site speed and Core Web Vitals' },
      { ix: '02.8', label: 'Reporting and attribution' },
    ],
  },
  deliver: {
    label: 'who it is for',
    h2: 'And who it is not for.',
    paras: [
      'It suits a company where search traffic carries sales, that already pays for Google Ads to cover what organic search does not capture, and whose pages sit on the third page of results or further back. That is the situation where demand exists and the site does not take it.',
      'It does not suit someone looking for a 299-euro package with a guaranteed top ten in ninety days. No such guarantee is possible. Google does not sell positions and nobody can promise an outcome they do not control, and the amount of work that price can cover changes nothing measurable.',
      'Nor does it suit a company where nobody will implement the changes and nobody wants to. In that case even the best review ends up in a folder, and it is better to say so upfront.',
    ],
  },
  proof: {
    label: 'evidence',
    h2: 'Three engagements with checkable numbers.',
    intro: 'Every figure comes from Search Console, over periods of equal length.',
    caseIds: ['case-saas', 'case-legal', 'case-food'],
  },
  faq: {
    label: 'questions',
    h2: 'The questions that come up first.',
    items: [
      {
        q: 'Do you only work with companies in Serbia?',
        a: 'No. Indexa is registered in Belgrade, registration number 68602106, and works for domestic and foreign markets alike. Most of the work is in English, for clients outside Serbia, and that multi-market experience goes into the local projects too.',
      },
      {
        q: 'How much does it cost and how long does it take?',
        a: 'Three ways of working: one specific thing that gets solved and delivered, with fixed scope and deadline; running all of the SEO, monthly, with a twelve-month minimum; and guiding your team, monthly. The price is set after assessing the scope. Most start with the first, because it has an end and you can see what it produced.',
      },
      {
        q: 'Do you guarantee the first page?',
        a: "No, and no agency can honestly do so. Position depends on competition, on Google's changes and on your site, and I only control the third. What I do guarantee is that the changes get applied, that each one has a way to be verified, and that the before-and-after comparison uses periods of equal length.",
      },
    ],
  },
  related: {
    h2: 'Related',
    items: [
      { id: 'technical-seo', title: 'Technical SEO', blurb: 'Indexing, canonicals, Core Web Vitals and migrations.' },
      { id: 'seo-consulting', title: 'SEO consulting', blurb: 'When you have developers and need the direction.' },
    ],
  },
};

export const enMoreServices = {
  'audit-seo': auditSeo,
  'local-seo': localSeo,
  'ai-visibility': aiVisibility,
  'seo-agencija-beograd': seoAgencyBelgrade,
} as const;
