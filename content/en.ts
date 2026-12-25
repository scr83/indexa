import type { Content } from './types';

/* All English copy lives here. Edit this file to change the English site —
   nothing user-facing is hard-coded in the components. */

export const en: Content = {
  locale: 'en',
  htmlLang: 'en',
  path: '/',
  altPath: '/sr',

  meta: {
    title: 'Technical SEO Consulting, Implemented | Indexa',
    description:
      'Technical SEO consulting that ends in applied changes rather than a list of findings. Indexation, canonicals, Core Web Vitals and migrations, across English, Spanish and Serbian.',
    ogTitle: 'Technical SEO Consulting: Implemented, Not Recommended',
    ogDescription:
      'Technical and multilingual SEO across English, Spanish and Serbian, implemented in your codebase.',
    ogLocale: 'en',
    ogLocaleAlt: 'sr_RS',
  },


  nav: {
    cta: 'Free diagnosis',
    ctaId: 'diagnosis',
    menuServices: 'Services',
    menuIndustries: 'Industries',
    menuItems: {
      services: [
        { id: 'audit-seo', title: 'SEO audit', blurb: 'The diagnosis that sets what gets fixed first.' },
        { id: 'technical-seo', title: 'Technical SEO', blurb: 'Crawling, indexing, canonicals and Core Web Vitals.' },
        { id: 'local-seo', title: 'Local SEO', blurb: 'Google Business Profile and city pages.' },
        { id: 'seo-agencija-beograd', title: 'SEO agency in Belgrade', blurb: 'For companies operating in Serbia.' },
        { id: 'international-seo', title: 'International SEO', blurb: 'hreflang, intent per market and migrations.' },
        { id: 'ai-visibility', title: 'AI visibility', blurb: 'What Google and the assistants read before they cite you.' },
        { id: 'programmatic-seo', title: 'Programmatic SEO', blurb: 'Pages built from your data, only where there is demand.' },
        { id: 'seo-consulting', title: 'SEO consulting', blurb: 'Roadmap and review for teams that implement.' },
      ],
      industries: [
        { id: 'industry-legal', title: 'Law firms', blurb: 'One page per practice area, in a regulated category.' },
        { id: 'industry-saas', title: 'B2B SaaS', blurb: 'Several markets, hreflang and AI visibility.' },
        { id: 'industry-food', title: 'Food and nutrition', blurb: 'Exporters looking for buyers abroad.' },
        { id: 'industry-ecommerce', title: 'E-commerce', blurb: 'Facets, variants and crawl budget.' },
        { id: 'industry-machinery', title: 'Industrial machinery', blurb: 'Technical data sheets and buyers who decide slowly.' },
        { id: 'industry-education', title: 'Educational institutions', blurb: 'Programs, admissions and demand peaks.' },
      ],
    },
    links: [
      { id: 'results', label: 'Case studies' },
      { id: 'blog', label: 'Blog' },
      { id: 'field-notes', label: 'Field notes' },
      { id: 'about', label: 'About me' },
      { id: 'pricing', label: 'What it costs' },
    ],
    menuOpen: 'Menu',
    menuClose: 'Close',
  },

  hero: {
    kicker: 'EN / ES / SR · Belgrade',
    h1: 'Technical SEO, implemented, not recommended.',
    sub: 'International and multilingual SEO, in English, Spanish and Serbian.',
    lede:
      "Most search problems don't get solved by publishing more. They sit in how a site is built, how it handles different languages, and what Google and AI assistants can actually read from it. I find those problems with tools I built myself, and then I fix them, rather than sending you a report and wishing you luck.",
    ledeEmphasis: 'You deal with the person doing the work, start to finish.',
    ctaPrimary: 'Book a technical review',
    ctaSecondary: "What's included",
    metaLineBold: 'Belgrade',
    metaLine: ' · clients in Chile, Denmark and Australia',
    credentialsBold: '6 years',
    credentials: ' of experience · SEMrush and HubSpot certified (on-page and technical SEO) · Google-certified in Google Ads',
    panelFile: 'app/layout.tsx',
    panelFileNote: ', hreflang cluster',
    panelChip: '8 markets',
    panelStat: '14/23',
    panelFoot:
      "localised pages weren't being served to their own market. An invalid region code and a trailing-slash mismatch had broken return links across the cluster.",
  },

  pipeline: ['crawl', 'parse + classify', 'diff against baseline', 'patch', 'review', 'ship'],

  approach: {
    label: 'Approach',
    h2: "Most agencies can tell you what's broken. Far fewer can fix it.",
    paras: [
      'A technical audit usually ends where the hard part begins: a list of findings handed to a development team with its own roadmap, its own priorities, and no particular reason to trust whoever wrote the list. Six months later half of it is still open.',
      "I work the other way round. I read the codebase, run the crawls, write the migration scripts and open the pull requests. When the build is the reason your pages aren't indexed, that's a fix rather than a recommendation.",
    ],
    tableHeadLeft: 'What you usually get',
    tableHeadRight: 'What you get here',
    rows: [
      ['A findings document and a monthly call', 'Findings, and the change that resolves them'],
      [
        'An account manager relaying questions to a specialist you never meet',
        'One person on the call, who is also the person in the repository',
      ],
      ['Implementation is your problem', 'Work lands in your stack, reviewed by your team'],
      [
        'Reporting assembled from whatever the tool exports',
        'Reporting built against the questions you actually asked',
      ],
    ],
  },

  services: {
    label: 'SEO services',
    h2: 'The SEO fundamentals are the floor, not the pitch.',
    intro:
      "Every agency in this market sells the first block below. It's necessary, it's included in every engagement, and none of it is a reason to choose anyone. The two blocks under it are where the work actually differs.",
    localNote: 'A company operating in Serbia?',
    localLink: 'How I work as an SEO agency in Belgrade',
    bands: [
      {
        tier: '01 · the floor',
        pageId: 'technical-seo',
        title: 'SEO fundamentals',
        note:
          'Included in every engagement. Done properly, measured honestly, and never presented as the reason to hire anyone.',
        tiles: [
          { ix: '01.1', label: 'Technical audit and crawl diagnostics' },
          { ix: '01.2', label: 'Keyword and search-intent research' },
          { ix: '01.3', label: 'On-page: titles, structure, internal links' },
          { ix: '01.4', label: 'Content briefs and editorial direction' },
          { ix: '01.5', label: 'Link profile and digital PR' },
          { ix: '01.6', label: 'Local SEO and Google Business Profile' },
          { ix: '01.7', label: 'Page speed and Core Web Vitals' },
          { ix: '01.8', label: 'Reporting and attribution' },
        ],
      },
      {
        tier: '02 · the specialism',
        pageId: 'international-seo',
        title: 'Search across language markets',
        note:
          'English, Spanish and Serbian handled directly, not translated and hoped for. The part most agencies quietly decline.',
        tiles: [
          { ix: '02.1', label: 'hreflang architecture and integrity' },
          { ix: '02.2', label: 'Market-by-market intent research' },
          { ix: '02.3', label: 'International URL and domain strategy' },
          { ix: '02.4', label: 'Localisation rather than translation' },
          { ix: '02.5', label: 'Cross-market cannibalisation audits' },
          { ix: '02.6', label: 'Per-market SERP and competitor mapping' },
          { ix: '02.7', label: 'Migration across locales' },
          { ix: '02.8', label: 'Native review beyond the three languages' },
        ],
      },
      {
        tier: '03 · the engineering',
        pageId: 'programmatic-seo',
        title: 'Automation and tooling',
        note:
          'The work that needs someone who can both diagnose the problem and build the thing that fixes it.',
        tiles: [
          { ix: '03.1', label: 'Changes implemented, not just specified' },
          { ix: '03.2', label: 'Nightly crawl and regression monitoring' },
          { ix: '03.3', label: 'Structured data and entity graph' },
          { ix: '03.4', label: 'Migration planning and execution' },
          { ix: '03.5', label: 'AI-assisted analysis at volume' },
          { ix: '03.6', label: 'Visibility tracking inside AI answers' },
          { ix: '03.7', label: 'Custom reporting built on Reportr' },
          { ix: '03.8', label: 'Log-file and API-level analysis' },
        ],
      },
    ],
    bandCta: 'Read about this',
  },

  multilingual: {
    label: 'Markets and languages',
    h2: 'Multilingual SEO',
    paras: [
      "Multilingual SEO fails in the plumbing, not the prose: return links that don't reciprocate, invalid region codes, two markets competing for the same query, or a migration that quietly orphans half a market. These are engineering faults, and they don't show up in a rankings report.",
      "That's why one person who works in all three languages runs it: the same person who reviews the technical architecture researches how people search in each market and decides how to localise. Nothing passes through a translator who has never seen a SERP.",
    ],
    matrixBar: 'hreflang return-link matrix: ',
    legend: ['return link valid', 'missing or invalid', 'self'],
    langs: ['English, direct', 'Español, direct', 'Srpski, direct'],
    langsSecondary: 'Português, German, French, Nordics, native review',
    directions: [
      {
        from: 'SR',
        to: 'EU / US',
        title: 'Serbian companies selling abroad',
        body:
          'Export manufacturing, IT services, specialised equipment. The search problem is in English and German, not in Serbian.',
      },
      {
        from: 'ES',
        to: 'LATAM',
        title: 'Spanish companies entering Latin America',
        body:
          'Spain and Latin America are not one market. Treating them as one is the single most common way this breaks.',
      },
      {
        from: 'EU',
        to: 'LATAM',
        title: 'European companies entering Spanish-speaking markets',
        body:
          'For teams that want to talk to a native of the market and understand how Spanish-speaking buyers really search, without relying on translations.',
      },
    ],
  },

  machine: {
    label: 'Automation',
    h2: "Most of this runs without me. That's the point.",
    intro:
      'Crawling, parsing, classifying and diffing are machine work, and they run nightly whether or not anyone is watching. Models handle the parts that need language (classifying intent, clustering entities, drafting schema) and every output is reviewed before it reaches your site. Judgement stays human. Volume does not.',
    dagBar: 'nightly pipeline',
    dagFoot:
      'The pipeline is the same whether or not I have repository access. With it, the output is a pull request. Without it, a documented change set your developers can apply and verify.',
    dagLabels: {
      input: 'INPUT',
      machine: 'MACHINE',
      gate: 'GATE',
      output: 'OUTPUT',
      crawl: 'site crawl',
      gsc: 'Search Console API',
      logs: 'server logs',
      parse: 'parse + classify intent',
      diff: 'diff vs. last known good',
      entities: 'cluster entities + schema',
      reviewA: 'human',
      reviewB: 'review',
      pr: 'pull request',
      changeSet: 'change set',
      modelAssisted: 'model-assisted',
      everyChange: 'every change',
      withRepo: 'repo access',
      withoutRepo: 'no repo access',
      caption: 'runs 03:00 UTC · nothing reaches your site unreviewed',
    },
    logRun: 'run',
    logLive: 'LIVE',
    logElapsed: 'elapsed',
    logLines: [
      { ts: '03:00:02', text: 'crawl start <v>2,148</v> urls · <v>6</v> locales' },
      { ts: '03:04:19', text: 'render queue drained <ok>ok</ok>' },
      { ts: '03:04:51', text: 'classify intent → <v>6</v> clusters' },
      { ts: '03:05:30', text: 'schema validate <warn>31 warnings</warn>' },
      { ts: '03:06:11', text: 'canonical conflict <err>4</err> templates' },
      { ts: '03:06:44', text: 'hreflang return links <err>broken</err> <v>de↔nb</v>' },
      { ts: '03:07:02', text: 'diff vs baseline <v>+18 −6</v>' },
      { ts: '03:07:40', text: 'draft patch <ok>ready</ok>' },
      { ts: '08:12:05', text: 'review by <v>sebastian</v> <ok>approved</ok>' },
      { ts: '08:12:31', text: 'opened PR <v>#412</v> → <ok>awaiting merge</ok>' },
    ],
  },

  engineering: {
    label: 'Engineering',
    h2: 'When SEO needs engineering.',
    intro:
      'Web development, software and automation: I do those for SEO too. Everything I build is measured against the same baseline as the rest of the work.',
    cards: [
      {
        tag: 'Changes to the site',
        title: 'Web development',
        body: 'If the fix lives in the site\'s code, I write it and leave it ready for review, or apply it on your platform.',
      },
      {
        tag: 'Monitoring and scripts',
        title: 'Automation',
        body: 'Scheduled crawls, regression checks, migration scripts and bulk-change scripts, so the repetitive work does not depend on anyone\'s memory.',
      },
      {
        tag: 'Custom tools',
        title: 'Software',
        body: 'Reports and analyses built around the questions that matter in your case, instead of whatever the tool exports.',
      },
    ],
  },

  work: {
    label: 'How we work together',
    h2: 'Three ways in. The first one is how most people start.',
    intro:
      "Two things separate these: whether the work has an end date, and whose desk the implementation lands on. Most clients begin with one scoped problem, which is the cheapest way to find out whether I'm any good, and move to an ongoing engagement once that's answered.",
    lanes: [
      {
        title: 'We fix one thing',
        who: 'Something specific is broken, or about to be',
        entryBadge: 'MOST CLIENTS START HERE',
        shape: 'FINITE · HAS AN END DATE',
        shapeFinite: true,
        barSelf: 100,
        barClient: 0,
        keyLeft: 'Indexa does the work',
        keyRight: 'then hands it over',
        keyRightSage: true,
        desc:
          "One defined problem, one fixed price, one delivery date. A migration that broke the site, pages that stopped being indexed, an international setup that never worked, or a migration you haven't done yet and don't want to get wrong.",
        chips: ['Fixed scope', 'Fixed fee', 'Fixed date', 'Evidence attached'],
      },
      {
        title: 'We run it',
        who: 'You have nobody doing search',
        shape: 'ONGOING · 12-MONTH MINIMUM',
        barSelf: 88,
        barClient: 12,
        barFade: true,
        keyLeft: 'Indexa does the work',
        keyRight: 'you approve',
        desc:
          'We own organic search and keep owning it, with no end date: strategy, technical work, content direction and the implementation itself. Minimum contract of 12 months.',
        chips: ['Blocks 01–03', 'Nightly monitoring', 'Multi-market', 'Revenue reporting'],
      },
      {
        title: 'We guide your team',
        pageId: 'seo-consulting',
        who: 'You have people, you need direction',
        shape: 'ONGOING · RENEWS MONTHLY',
        barSelf: 28,
        barClient: 72,
        keyLeft: 'Indexa recommends',
        keyRight: 'your team implements',
        desc:
          'For in-house teams and the agencies working alongside them. We recommend, your team implements, and together we decide which strategy to pursue.',
        chips: ['Roadmap priorities', 'Pre-migration review', 'Independent audit', 'Direct access'],
      },
    ],
    laneCta: 'More on consulting',
  },

  results: {
    label: 'Case results',
    h2: 'Every number here starts from a stated baseline.',
    intro:
      '"+400% organic traffic" isn\'t a result. Four hundred percent of what, over what period, against what seasonal comparison: that\'s a result. Each engagement below shows where it started.',
    cases: [
      {
        id: 'case-saas',
        sector: 'B2B SaaS · Denmark · multi-market',
        from: '584K',
        to: '885K',
        title: 'Search visibility rebuilt across a multi-market SaaS site',
        basis:
          'Impressions, six months against the previous six in Search Console. Clicks 7.79K → 9.72K over the same comparison. Average position 18.7 → 15.2.',
        spark: 'M0 40 L40 41 L72 39 L100 36 L128 28 L156 20 L188 11 L240 4',
      },
      {
        id: 'case-legal',
        sector: 'DUI defence law firm · regulated · Chile',
        from: '19.8',
        to: '8.5',
        title: 'Off page two, onto page one, and 90% of the ad budget cut',
        basis:
          'Average position, six months against the previous six in Search Console. Impressions 9.23K → 17.9K. Google Ads spend reduced by 90% with client volume held.',
        inverted: true,
        spark: 'M0 6 L34 10 L62 9 L92 16 L124 22 L158 28 L198 33 L240 36',
      },
      {
        id: 'case-food',
        sector: 'Food & nutrition · 6 markets · 95% export revenue',
        from: '0',
        to: '4',
        title: 'First leads from search in the site\'s ten-year history',
        basis:
          'Enquiries through the site in the first three months after the rebuild, against a baseline of zero in ten years online. Leads have continued since. Average position 13.4 at baseline, 4.7 today; monthly impressions 1,472 → 2,330.',
        spark: 'M0 44 L48 44 L96 43 L132 38 L166 28 L196 18 L220 10 L240 4',
      },
    ],
    caseCta: 'Read the full case',
    featured: {
      sector: 'Heavy-machinery accessories retailer · Chile',
      title: 'Average position with Google Ads switched off and sales sustained',
      from: '10.8',
      to: '5.9',
      label: 'Average position, with the ads switched off completely and sales sustained.',
      note: 'Clicks \u221214% over the same period: traffic fell and ended up better qualified, and the ad budget was stopped.',
      basis: '6 months against the previous 6 · Search Console',
    },
    ai: {
      sourceBold: 'Google Search Console',
      source: ', generative AI features',
      beta: 'BETA',
      who: 'same engagement as case 01 · client anonymised',
      stats: [
        { big: '84,951', unit: "impressions inside Google's AI answers, 18 May – 4 Dec 2026" },
        { big: '168 → 908', unit: 'per day, first thirty days against the last thirty' },
        {
          big: '94.8%',
          unit: "of those appearances outside the client's home market, across 210 countries",
        },
      ],
      chartLabel:
        "Daily impressions in Google's generative AI features across 201 days: around 168 a day through the first month, rising from late September to around 908 a day by late November and early December.",
      axis: ['18 May', 'late Sept: the shift', '4 Dec 2026'],
      foot: "Search Console reports appearances in Google's AI Overviews and AI Mode only; it says nothing about ChatGPT or Perplexity, and neither does this chart. Every point above is one day of exported Search Console data, not an estimate.",
    },
  },

  tools: {
    label: 'SEO tooling',
    h2: 'I build the tools I use on your account.',
    paras: [
      'Reportr is a reporting platform I built and run. It exists because client reporting used to cost me a working day per account, and the off-the-shelf options answered questions nobody had asked.',
      'That\'s what the word "engineering" on this page rests on. Not a claim about methodology, a product you can sign up for and use, whether or not we ever work together.',
    ],
    cta: 'Look at Reportr',
    graphBar: 'entity graph: what assistants read before they cite you',
    caps: [
      ['In your repository', 'Next.js, WordPress, Shopify, HubSpot. Branch, pull request, your review process.'],
      [
        'In your data',
        'Search Console and GA4 through the API rather than the interface. Log files when the question needs them.',
      ],
      ['In your pipeline', 'Scheduled crawls, schema validation, regression checks on every deploy.'],
      [
        'In your markets',
        'English, Spanish and Serbian directly. Everything else through native review, never machine translation alone.',
      ],
    ],
  },

  limits: {
    label: 'Limits',
    h2: "What I don't do.",
    items: [
      "I don't guarantee rankings. Nobody can.",
      "I don't promise timelines shorter than a crawl cycle: indexing changes move in weeks and ranking changes in quarters.",
      "I don't publish a result without its baseline, or hide the metrics that went down.",
      "If a service doesn't apply to your case (programmatic SEO with no demand behind it, for example), I tell you instead of selling it.",
      'I work with few clients at a time, so that I do the work myself: in general I take no more than six at once.',
    ],
  },

  contact: {
    label: 'Contact',
    h2: 'Send me the site and the problem.',
    body:
      "The diagnosis is free and carries no commitment. You'll get an honest read on whether it's a technical problem, a content problem, a competitive problem, or not a problem worth solving. If it's the last one I'll say so; that answer costs you nothing and saves us both a proposal. If we work together afterwards, the full audit is built on that diagnosis and in general I don't charge for it separately.",
    email: 'sebastian@indexaseo.dev',
    linkedin: 'LinkedIn',
    copied: 'Address copied',
  },

  footer: {
    left: 'Indexa · Beograd, RS · ',
    regNumber: 'Matični broj 68602106',
    email: 'sebastian@indexaseo.dev',
    industriesLabel: 'Industries',
    industries: [
      { id: 'case-saas', label: 'B2B SaaS' },
      { id: 'case-legal', label: 'Law firms' },
      { id: 'case-food', label: 'Food & nutrition' },
      { id: 'industry-ecommerce', label: 'E-commerce' },
      { id: 'industry-machinery', label: 'Industrial machinery' },
      { id: 'industry-education', label: 'Education institutions' },
    ],
    allResults: 'All results',
    companyLabel: 'Indexa',
    company: [
      { id: 'about', label: 'About me' },
      { id: 'pricing', label: 'What it costs' },
      { id: 'blog', label: 'Blog' },
      { id: 'field-notes', label: 'Field notes' },
      { id: 'glossary', label: 'SEO glossary' },
      { id: 'diagnosis', label: 'Free diagnosis' },
    ],
  },
};
