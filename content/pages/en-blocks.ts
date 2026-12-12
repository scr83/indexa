import type { BlockPage } from '../types';

/* English industry and company pages from the site copy deck. Each page is a
   hero plus a run of typed blocks (see BlockPage in ../types), rendered by
   BlockPageView. The order of the blocks is the order on the page. */

const industryEcommerce: BlockPage = {
  locale: 'en',
  meta: {
    title: 'Ecommerce SEO: technical SEO for stores | Indexa',
    description:
      'Technical SEO for online stores: faceted navigation, canonicals, product structured data and crawl budget on large catalogues, applied in your code.',
    ogTitle: 'Ecommerce SEO — a catalogue that is crawled, indexed and understood',
    ogDescription: 'Facets, pagination, variants, product data and crawl budget for online stores.',
  },
  kicker: 'Ecommerce SEO',
  name: 'Ecommerce SEO',
  h1: 'Ecommerce SEO that gets the catalogue crawled, indexed and understood.',
  sub: 'Facets, pagination, variants, product data and crawl budget — the technical problems a store creates for itself as it grows.',
  schema: 'service',
  blocks: [
    {
      kind: 'proof',
      label: 'proof',
      h2: 'Published case studies.',
      caseIds: [],
      empty: 'There is no published case study from this industry yet.',
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'Does this work with Shopify, WooCommerce, VTEX or a custom store?',
          a: 'Yes, though how it is applied changes. On a custom store, or with access to the code, the fixes arrive as pull requests. On a hosted platform some things can be changed thoroughly and others cannot; control over certain parameters or over robots.txt, for instance, depends on the platform. The diagnosis says up front which is which, rather than promising what the platform does not allow.',
        },
        {
          q: 'Should every filter be blocked?',
          a: 'No. Blocking everything loses the combinations with real demand, such as a category plus a brand or colour that people search for by name. The criterion is demand and actual crawling: combinations with searches are indexed under a clean URL, and the rest are handled with canonicals, internal linking and, where appropriate, robots.txt.',
        },
        {
          q: 'How long before a large store sees the change?',
          a: 'Crawl and indexation changes show in Search Console within two to four weeks of the fix reaching production, because Google has to recrawl the catalogue and on a large one that takes time. Traffic and sales changes come later and are measured against the same period of the previous year. Anyone promising results before the first crawl cycle is describing something else.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Related',
      items: [
        {
          id: 'technical-seo',
          title: 'Technical SEO',
          blurb: 'The detail of what the technical work covers and the order it is done in.',
        },
        {
          id: 'programmatic-seo',
          title: 'Programmatic SEO',
          blurb: 'When the catalogue or the data supports pages that are genuinely useful.',
        },
        {
          id: 'international-seo',
          title: 'International SEO',
          blurb: 'When the store sells in more than one country or language.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Scope the work',
    to: '#contact',
  },
  ctaSecondary: {
    label: 'See what that looks like',
    to: 'technical-seo',
  },
};

const industryMachinery: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO for industrial machinery | Indexa',
    description:
      'Technical SEO for industrial machinery makers and distributors: specification pages, multilingual catalogues and searches by model and spare part.',
    ogTitle: 'SEO for industrial machinery — every machine found by its model',
    ogDescription:
      'Technical datasheets, spare parts, multilingual catalogues and measurable quote requests.',
  },
  kicker: 'SEO for industrial machinery',
  name: 'Industrial machinery',
  h1: 'SEO for industrial machinery: every machine found by its model.',
  sub: 'Technical pages, catalogues with hundreds of models, spare parts and export markets — for buyers who search precisely and decide slowly.',
  schema: 'service',
  blocks: [
    {
      kind: 'proof',
      label: 'proof',
      h2: 'Published case studies.',
      caseIds: [],
      empty: 'There is no published case study from this industry yet.',
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'Does this work if we do not publish prices?',
          a: 'Yes. In machinery most catalogues do not publish a price and search works just the same: people search by model, capacity or application. What changes is that price-based rich results are off the table, and the goal becomes getting the page into the comparison and generating the quote request.',
        },
        {
          q: 'What happens to catalogues in PDF?',
          a: 'It depends on how much content relies on them. PDFs are indexed, but a web page with the specifications as text is better for being found and compared, and the PDF stays as a complementary download. The most-searched items are usually migrated first, not the whole catalogue at once.',
        },
        {
          q: 'Do we need a version per language if we sell in several countries?',
          a: 'If you sell in markets with different languages, a properly implemented version per language with hreflang usually performs better than a single one, but only where a buyer searches in that language. It is decided market by market with demand data, and translating everything out of habit is avoided.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Related',
      items: [
        {
          id: 'technical-seo',
          title: 'Technical SEO',
          blurb: 'The detail of what the technical work covers and the order it is done in.',
        },
        {
          id: 'international-seo',
          title: 'International SEO',
          blurb: 'When the catalogue sells in several language markets at once.',
        },
        {
          id: 'seo-consulting',
          title: 'SEO consulting',
          blurb: 'When there is already a team and what is missing is direction.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Scope the work',
    to: '#contact',
  },
  ctaSecondary: {
    label: 'See what that looks like',
    to: 'technical-seo',
  },
};

const industryEducation: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO for education institutions | Indexa',
    description:
      'Technical SEO for schools, colleges and universities: programme pages, admissions, structured data and migrations that keep rankings intact.',
    ogTitle: 'SEO for education institutions — every programme found',
    ogDescription:
      'Programmes, admissions, campuses and intakes: architecture and technical SEO for education sites.',
  },
  kicker: 'SEO for education institutions',
  name: 'Education institutions',
  h1: 'SEO for education institutions: every programme found.',
  sub: 'Programmes, admissions, campuses and intakes — large sites, many authors and demand peaks that do not wait.',
  schema: 'service',
  blocks: [
    {
      kind: 'proof',
      label: 'proof',
      h2: 'Published case studies.',
      caseIds: [],
      empty: 'There is no published case study from this industry yet.',
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'Should faculty subdomains be consolidated into one domain?',
          a: "It depends. A subdomain per unit splits authority and means each one is worked on separately; consolidating them into folders of the main domain usually concentrates it. But a migration that size has real costs and risks, and sometimes tidying what exists is the better move. It is decided from each subdomain's data, not by rule.",
        },
        {
          q: 'What about admissions pages from previous years?',
          a: 'The better practice is one stable URL per procedure, such as admissions or scholarships, with its content updated each cycle, rather than a new page every year. Old versions that already exist are redirected to the current one or archived with a clear notice, depending on whether they have value of their own.',
        },
        {
          q: 'Does this work the same for a school as for a university?',
          a: 'The technical approach is the same; scale and who decides differ. A school with a small site needs the basics done well: programmes, admissions and correct contact and location details. A university with several campuses and faculties needs architecture and a governance rule for the site as well.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Related',
      items: [
        {
          id: 'technical-seo',
          title: 'Technical SEO',
          blurb: 'The detail of what the technical work covers and the order it is done in.',
        },
        {
          id: 'international-seo',
          title: 'International SEO',
          blurb: 'When the site has to attract students in more than one language.',
        },
        {
          id: 'seo-consulting',
          title: 'SEO consulting',
          blurb: 'When there is already a web team and what is missing is direction.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Scope the work',
    to: '#contact',
  },
  ctaSecondary: {
    label: 'See what that looks like',
    to: 'technical-seo',
  },
};

const industryLegal: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO for lawyers and law firms | Indexa',
    description:
      'SEO for lawyers and law firms: one page per practice area, a regulated category and a published case with a baseline.',
  },
  kicker: 'Industry · Law firms',
  name: 'Law firms',
  h1: 'SEO for lawyers and law firms.',
  sub: 'People searching for a lawyer compare few options and decide fast. My job is to get your firm to appear in those searches, with one page per practice area and without depending on paying for every click.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'how people search',
      h2: 'A regulated category, and competitors buying the same clicks.',
      paras: [
        'A regulated law firm usually covers with Google Ads the queries its own site fails to rank for. It works, and it costs money every month without accumulating anything.',
        'In this category the competition is largely other firms buying the same clicks, so the cost per enquiry in ads rises over time instead of falling. The organic work is to stop renting visibility the site should own.',
        'It is also a regulated category, which limits what can be said and how. I define that with the firm before publishing: the case figures are public, the details of what was published belong to the client.',
      ],
    },
    {
      kind: 'list',
      label: 'what changes',
      h2: 'What changes in this sector.',
      items: [
        'One page per practice area, each with its own search intent.',
        'City pages only where there is demand, with their own content and not a template with the city swapped.',
        'Visible trust signals: biographies, bar membership and reviews.',
        'Google Business Profile for local searches.',
        'Informational and commercial queries kept apart: the first bring impressions, the second bring clients.',
        'A baseline in Search Console, to measure how much ad spend can stop being paid.',
      ],
    },
    {
      kind: 'proof',
      label: 'published case',
      h2: 'One case, with its limits.',
      intro: 'A DUI defence firm in Chile. The figures and their limits are on the case page.',
      caseIds: ['case-legal'],
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'Can I stop paying for Google Ads?',
          a: "In the published case, the firm cut spend by 90% with enquiry volume sustained. That figure is the client's own: I did not measure it, and I don't promise it for your firm. It depends on competition and on the starting point.",
        },
        {
          q: 'How long until something shows?',
          a: 'Technical changes are crawled in two to four weeks. Rankings come later: one to two quarters before a comparison is worth making.',
        },
        {
          q: 'Why did CTR fall in the case?',
          a: "Because impressions almost doubled: the firm began appearing for broader queries, including informational ones, which don't get clicked. It is published in the table, not omitted.",
        },
        {
          q: "What can be published on a law firm's site?",
          a: 'The profession has its own advertising limits. I review them with you before writing anything; the last word on what can be said belongs to the firm.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Services that support this work',
      items: [
        {
          id: 'local-seo',
          title: 'Local SEO',
          blurb: 'Pages per practice area and city, and the Google Business Profile.',
        },
        {
          id: 'audit-seo',
          title: 'SEO audit',
          blurb: 'The diagnosis that sets what gets fixed first.',
        },
        {
          id: 'technical-seo',
          title: 'Technical SEO',
          blurb: 'The foundations each practice-area page rests on.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  ctaSecondary: {
    label: 'See the DUI law firm case',
    to: 'case-legal',
  },
};

const industrySaas: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO for multi-market B2B SaaS | Indexa',
    description:
      'SEO for B2B SaaS with several markets: hreflang, intent per market and visibility in AI answers, with a published case.',
  },
  kicker: 'Industry · B2B SaaS',
  name: 'B2B SaaS',
  h1: 'SEO for B2B SaaS that sells in several markets.',
  sub: 'A product in several languages breaks in the plumbing: return links, region codes, canonicals. I diagnose it, fix it and measure it with comparable periods.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'how people search',
      h2: "The content was there. What didn't hold was the signal of which page belongs to which market.",
      paras: [
        'A SaaS serving eight language markets from one codebase usually has the localised content and the pages in place. What fails is the set of signals that tells Google which page belongs to which market.',
        "In the published case, two faults did almost all the damage: one locale declared a region code that is not valid, and another had a trailing slash on one side of the pair and not on the other. The return links didn't resolve, and hreflang is only honoured when every page in the cluster points to all the others.",
        "The visible symptom is the one clients usually report: visitors landing on the wrong language version, and localised pages that don't rank in the market they were written for.",
      ],
    },
    {
      kind: 'list',
      label: 'what changes',
      h2: 'What changes in this sector.',
      items: [
        'An hreflang cluster that validates in both directions, verified after every change.',
        'Valid language and region codes, and a single trailing-slash policy.',
        'Search intent per market, not translated keywords.',
        'Cannibalisation between locales: two of your own markets competing for the same query.',
        'Product and comparison pages that read without JavaScript.',
        "Measurement of visibility in Google's AI features, with its limit declared.",
      ],
    },
    {
      kind: 'proof',
      label: 'published case',
      h2: 'One case, with its limits.',
      intro: 'A B2B SaaS in Denmark, with eight markets.',
      caseIds: ['case-saas'],
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'Subfolders, subdomains or separate domains?',
          a: 'Subfolders for almost everyone, because authority is shared across the whole site. Country domains make sense when there is a real legal or operational separation per market. The answer depends on what already exists, and migrating between them is a project in itself.',
        },
        {
          q: 'Was the hreflang fix the only cause of the improvement?',
          a: "I don't isolate it as the only cause. The client was launching product and publishing content in the same period, and no SEO work on a live site is a controlled experiment. What can be stated is that the cluster was broken, that the fix was applied and that the recovery came afterwards.",
        },
        {
          q: 'What about revenue?',
          a: "Search Console reports impressions, clicks and position, not what those clicks were worth. I don't have the client's commercial figures to publish them.",
        },
        {
          q: 'Can I verify the figures?',
          a: 'The client is anonymised at its own request. You can ask me for the comparison periods, which are declared, and check that they match.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Services that support this work',
      items: [
        {
          id: 'international-seo',
          title: 'International SEO',
          blurb: 'hreflang, intent per market and migrations between locales.',
        },
        {
          id: 'ai-visibility',
          title: 'AI visibility',
          blurb: 'The same work is the source of the Google AI features panel.',
        },
        {
          id: 'seo-consulting',
          title: 'SEO consulting',
          blurb: 'For a product team that implements on its own.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  ctaSecondary: {
    label: 'See the SaaS case',
    to: 'case-saas',
  },
};

const industryFood: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO for food and nutrition exporters | Indexa',
    description:
      'SEO for food and nutrition companies that export: first enquiries from search after ten years of the site, with baseline and limits.',
  },
  kicker: 'Industry · Food and nutrition',
  name: 'Food and nutrition',
  h1: 'SEO for food and nutrition companies that export.',
  sub: 'When 95% of revenue comes from outside the home market, the demand already exists and is served through other channels. The work is to get the site to appear where buyers already search.',
  schema: 'service',
  blocks: [
    {
      kind: 'prose',
      label: 'how people search',
      h2: "Buyers who search, and a site that isn't in the results.",
      paras: [
        'An exporter with six markets serves its demand entirely through channels other than the website. That is the situation where search work has the clearest argument: the buyers exist and they are searching.',
        'In the published case, the company had never done SEO. The site had been online for ten years, was indexed and had not produced a single enquiry from search. The baseline was not low: it was zero.',
        'The six markets are Chile, Thailand, South Korea, Australia, Italy and Brazil. English, Spanish and Serbian I work directly; the rest, with a native reviewer for the text.',
      ],
    },
    {
      kind: 'list',
      label: 'what changes',
      h2: 'What changes in this sector.',
      items: [
        'Intent research per market, not a translated keyword list.',
        'URL and language architecture designed for several markets at once.',
        'Product and category pages that answer what an international buyer asks.',
        'Structured data for product and organisation.',
        'Measurement with monthly averages when the periods are not of equal length.',
        "Enquiries counted from the site itself, with the client's own log as the source.",
      ],
    },
    {
      kind: 'proof',
      label: 'published case',
      h2: 'One case, with its limits.',
      intro: 'A food and nutrition exporter, with six markets.',
      caseIds: ['case-food'],
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'How many enquiries can I expect?',
          a: "I don't promise it. Four enquiries in three months, from a baseline of zero, is proof that the channel exists on a site where that had never been shown. It is not proof of an established channel.",
        },
        {
          q: 'Why do you publish monthly averages and not totals?',
          a: 'Because the two periods are not the same length, and comparing a longer one against a shorter one inflates the apparent change. The monthly figure is the comparison that holds up.',
        },
        {
          q: 'Does it work in markets like Thailand or South Korea?',
          a: 'The architecture and the research are the same work in any language. What changes is that the text is reviewed by someone who speaks the language, and I state which part was reviewed by whom.',
        },
        {
          q: 'How are enquiries counted?',
          a: 'Through the site itself, recorded by the client. Search Console does not report contact enquiries and I have not audited their CRM.',
        },
      ],
    },
    {
      kind: 'related',
      h2: 'Services that support this work',
      items: [
        {
          id: 'international-seo',
          title: 'International SEO',
          blurb: 'Six export markets, so the international work supported this one.',
        },
        {
          id: 'technical-seo',
          title: 'Technical SEO',
          blurb: 'The rebuild of the site started with the foundations.',
        },
        {
          id: 'seo-consulting',
          title: 'SEO consulting',
          blurb: 'Direction for a team that implements on its own.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  ctaSecondary: {
    label: 'See the food case',
    to: 'case-food',
  },
};

const about: BlockPage = {
  locale: 'en',
  meta: {
    title: 'About me: Sebastián Contreras, technical SEO | Indexa',
    description:
      'Sebastián Contreras, a civil engineer, does technical and international SEO in English, Spanish and Serbian. One person diagnoses, implements and reports.',
  },
  kicker: 'About me',
  name: 'About',
  h1: "I'm Sebastián Contreras. I do technical SEO.",
  sub: "I'm a civil engineer, Chilean, and I live in Serbia. Indexa is one person: whoever talks to you is the one who diagnoses, fixes and reports.",
  schema: 'about',
  blocks: [
    {
      kind: 'prose',
      label: 'who',
      h2: 'Who does the work.',
      paras: [
        'My training is in civil engineering, at the University of Valparaíso. I work with clients in several markets, mostly in technical and regulated sectors: law, SaaS, nutrition and export.',
        'I work in English, Spanish and Serbian directly. The clients I have worked with are in Chile, Denmark and Australia.',
        'I have six years of SEO experience. I am certified in SEMrush and HubSpot, in on-page and technical SEO, and by Google in Google Ads.',
        'I have run more than ten recurring clients in international markets.',
      ],
    },
    {
      kind: 'steps',
      label: 'how I work',
      h2: "Four rules that don't change.",
      items: [
        {
          t: 'One person',
          b: 'There is no account executive and no handoff. Whoever is on the call is the one who makes the change.',
        },
        {
          t: 'Implemented, not recommended',
          b: 'The result of an audit is a change applied and verified, or a set of changes ready to apply. If code or automation is needed, I build it myself.',
        },
        {
          t: 'Limits in plain view',
          b: "I say what a service does not cover and in which markets I don't have clients yet.",
        },
        {
          t: 'Figures with their base',
          b: 'Equal periods, a baseline and the metrics that went down. No percentages from zero.',
        },
      ],
    },
    {
      kind: 'chips',
      label: 'credentials',
      h2: 'Experience and certifications.',
      intro: 'Six years doing SEO, with certifications in the tools I work with.',
      items: [
        '6 years of experience',
        'SEMrush · on-page and technical SEO',
        'HubSpot · on-page and technical SEO',
        'Google Ads · Google-certified',
      ],
    },
    {
      kind: 'chips',
      label: 'platforms and markets',
      h2: 'Where I have worked.',
      intro:
        'I have worked with WordPress, Shopify, HubSpot, Webnode and Squarespace, among others. The markets with clients are Chile, Denmark and Australia; the food case also covers Thailand, South Korea, Italy and Brazil.',
      items: [
        'WordPress',
        'Shopify',
        'HubSpot',
        'Webnode',
        'Squarespace',
        'Chile',
        'Denmark',
        'Australia',
        'English',
        'Spanish',
        'Serbian',
      ],
    },
    {
      kind: 'list',
      label: 'limits',
      h2: "What I don't do.",
      items: [
        "I don't guarantee rankings. Nobody can.",
        "I don't promise timelines shorter than a crawl cycle: indexing changes move in weeks and ranking changes in quarters.",
        "I don't publish a result without its baseline, or hide the metrics that went down.",
        "If a service doesn't apply to your case (programmatic SEO with no demand behind it, for example), I tell you instead of selling it.",
        'I work with few clients at a time, so that I do the work myself: in general I take no more than six at once.',
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  ctaSecondary: {
    label: 'See the cases',
    to: 'results',
  },
};

const pricing: BlockPage = {
  locale: 'en',
  meta: {
    title: 'What an SEO agency costs in Serbia | Indexa',
    description:
      'What the price of an SEO service in Serbia depends on, and how I quote after a free diagnosis.',
  },
  kicker: 'Quote',
  name: 'What it costs',
  h1: 'What an SEO agency costs in Serbia: what the price depends on.',
  sub: 'The price depends on the site, not on a list. This is what moves it and how I quote.',
  schema: 'page',
  blocks: [
    {
      kind: 'list',
      label: 'what moves the price',
      h2: 'What moves the price.',
      items: [
        'Size and state of the site: a 30-page site and a 30,000-page site are not worked the same way.',
        'Competition in the sector: some searches are contested by a few players, others by dozens.',
        'Markets and languages: each market adds keywords, content and technical review.',
        'Who implements: some prices cover reports and others cover changes to the site. I make the changes.',
      ],
    },
    {
      kind: 'table',
      label: 'site size',
      h2: 'The same job, at different sizes.',
      intro: 'The same review on three sites of different size. Page counts are illustrative, not a price list.',
      head: ['Site size', 'What changes', 'What it means for the quote'],
      rows: [
        [
          'About 20 pages',
          'Reviewed page by page; technical problems rarely repeat.',
          'Small scope, often one bounded piece of work.',
        ],
        [
          'About 200 pages',
          'Templates and duplicated content; link structure and indexation become a question.',
          'Scope is set by groups of pages, not one by one.',
        ],
        [
          '2,000 pages or more',
          'Problems multiply by template: canonicalisation, filters, pagination. Checking by hand is not realistic.',
          'Work runs through scripts and samples; scope and duration grow.',
        ],
      ],
      basis:
        'Sizes are an illustration, not a price list. The free diagnosis sets the real scope, and the price comes only after it.',
    },
    {
      kind: 'list',
      label: 'engagement types',
      h2: 'Three ways of working, three ways of quoting.',
      intro:
        'The price also depends on the engagement type: a piece of work with an end date, an ongoing one where I run the search, or consulting where your team executes.',
      items: [
        'We fix one thing: a defined problem, fixed scope and a delivery date. Quoted per piece of work.',
        'We run it: ongoing, with no end date and a minimum contract of 12 months. We take charge of organic search.',
        'We guide your team: consulting. We recommend, your team implements, and together we decide which strategy to pursue.',
      ],
    },
    {
      kind: 'steps',
      label: 'how I quote',
      h2: 'How I quote.',
      intro: 'Distrust any price given without seeing the site, mine included.',
      items: [
        {
          t: 'Free diagnosis',
          b: 'I review the site and tell you what I see. It costs nothing.',
        },
        {
          t: 'Scope',
          b: 'I define what gets done, in what order, and what stays out.',
        },
        {
          t: 'Proposal',
          b: 'Only then do you receive a price, with the scope in writing.',
        },
        {
          t: 'Tailored audit',
          b: "If we work together, the full audit is built on the diagnosis, and in general I don't charge for it separately.",
        },
      ],
    },
    {
      kind: 'faq',
      label: 'questions',
      h2: 'The questions that come up first.',
      items: [
        {
          q: 'How much does SEO cost?',
          a: "I can't give a number without seeing the site. A 20-page site and a 2,000-page site are not the same job, so not the same price. The free diagnosis sets the scope; the price comes with the proposal.",
        },
        {
          q: "Why don't you publish prices?",
          a: "Because the price depends on the site, the sector and who implements, and a public list would give a number that doesn't describe your case. I prefer to see the site first.",
        },
        {
          q: 'What does the diagnosis include, and does it cost anything?',
          a: "It's free. I review the site and tell you what I see: whether it's a technical problem, a content problem, a competition problem, or not a problem worth solving. If it's the last one, I tell you.",
        },
        {
          q: 'Do you charge for the audit?',
          a: 'The diagnosis is free. If we work together, the full audit is built on that base and in general I don\'t charge for it separately.',
        },
        {
          q: 'Why does consulting cost more per hour?',
          a: "Because the hours are the product: judgement applied to your particular situation, which can't be pooled or scheduled. Your team keeps the knowledge.",
        },
        {
          q: 'Can I start with something small?',
          a: "Yes. Most people start with a bounded problem, which is the cheapest way to find out whether I'm any good.",
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
};

const diagnosis: BlockPage = {
  locale: 'en',
  meta: {
    title: 'Free SEO diagnosis | Indexa',
    description:
      'Request a free SEO diagnosis: I review your site and tell you what I see, and whether it makes sense to work together. No commitment.',
  },
  kicker: 'Diagnosis',
  name: 'Free diagnosis',
  h1: 'Request your free SEO diagnosis.',
  sub: 'Tell me about your site. I check the basics and I reply myself, with what I see and whether it makes sense to work together.',
  schema: 'page',
  blocks: [
    {
      kind: 'prose',
      label: 'no cost',
      h2: 'The diagnosis is free.',
      paras: [
        "If we later work together, the full audit is built on that base, and in general I don't charge for it separately.",
        "You will receive an honest reading of whether it's a technical problem, a content problem, a competition problem, or not a problem worth solving. If it's the last one, I tell you. That answer costs you nothing and saves us both a proposal.",
      ],
    },
    {
      kind: 'steps',
      label: 'what happens next',
      h2: 'What happens after you write to me.',
      items: [
        {
          t: 'I review the site',
          b: 'A crawl, Search Console if you give me access, and what Google sees.',
        },
        {
          t: 'I tell you what I see',
          b: "Whether it's a technical problem, a content problem, a competition problem, or not worth solving.",
        },
        {
          t: 'I define the scope',
          b: 'If working together makes sense, the scope is put in writing before any price, and the full audit is built on the diagnosis.',
        },
      ],
    },
    {
      kind: 'list',
      label: 'what helps me to know',
      h2: 'What helps me to know.',
      intro: 'Put it in the email and I reply faster.',
      items: [
        'The site address and the platform it is built on.',
        'In which markets and languages you want to appear.',
        'Whether you pay for Google Ads today, and how much your business depends on it.',
        'Whether there was a migration or a change of platform recently.',
      ],
    },
  ],
  ctaPrimary: {
    label: 'Write to me',
    to: '#contact',
  },
};

const fieldNotes: BlockPage = {
  locale: 'en',
  meta: {
    title: 'Field notes: SEO notes, glossary and guides | Indexa',
    description:
      'Working notes, a glossary and articles on technical and international SEO, written by the person who does the work.',
  },
  kicker: 'Field notes',
  name: 'Field notes',
  h1: 'Field notes: SEO explained from the work.',
  sub: 'Notes on what I check on real sites, a glossary and articles. All of it is written by the same person who does the work.',
  schema: 'collection',
  blocks: [
    {
      kind: 'cards',
      label: 'notes',
      h2: 'Field notes and references.',
      intro: 'Each note starts from real work or from a question that comes up first.',
      items: [
        {
          tag: 'Field note',
          title: 'When CTR falls and the result improves',
          blurb: 'Three cases, the same explanation.',
          id: 'note-ctr',
        },
        {
          tag: 'Glossary',
          title: 'SEO dictionary from A to Z',
          blurb: 'One term per entry, with a short definition.',
          id: 'glossary',
        },
        {
          tag: 'Cases',
          title: 'Cases with a declared baseline',
          blurb: 'Every figure with its period and the metrics that went down.',
          id: 'results',
        },
        {
          tag: 'Quote',
          title: 'What an SEO agency costs in Serbia',
          blurb: 'What the price depends on and how it is quoted.',
          id: 'pricing',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  ctaSecondary: {
    label: 'Go to the glossary',
    to: 'glossary',
  },
};

const noteCtr: BlockPage = {
  locale: 'en',
  meta: {
    title: 'When CTR falls and the result improves | Field notes | Indexa',
    description:
      'Why CTR can fall while impressions, clicks and position improve, with three published cases and their baseline.',
  },
  kicker: 'Field note',
  name: 'When CTR falls and the result improves',
  h1: 'When CTR falls and the result improves.',
  sub: 'The three cases published on this site show a fall in CTR. In all three, the result improved. The two things are compatible, and understanding why is the first thing to do when reading a Search Console report.',
  schema: 'article',
  blocks: [
    {
      kind: 'table',
      label: 'the three cases',
      h2: 'Three cases, the same explanation.',
      head: ['Case', 'Impressions', 'CTR'],
      rows: [
        ['B2B SaaS · Denmark', '584K → 885K', '1.3% → 1.1%'],
        ['Law firm · Chile', '9.23K → 17.9K', '3.3% → 2.0%'],
        ['Food · 6 markets (monthly average)', '1,472 → 2,330', '4.9% → 3.6%'],
      ],
      basis:
        'Basis of each figure: Search Console, comparable periods, as declared on each case page.',
    },
    {
      kind: 'prose',
      label: 'what it is',
      h2: 'What CTR is.',
      paras: [
        'CTR is clicks divided by impressions. If impressions grow faster than clicks, CTR falls even though clicks also rise. It is arithmetic, not a sign of deterioration.',
      ],
    },
    {
      kind: 'prose',
      label: 'why it happens',
      h2: 'Why it happens.',
      paras: [
        'When a site starts to rank, it appears for many more queries: broader ones, more informational ones, and in lower positions where almost nobody clicks. Those queries add impressions and hardly any clicks, and the average falls.',
      ],
    },
    {
      kind: 'prose',
      label: 'when it is bad',
      h2: 'When it is a bad sign.',
      paras: [
        'A CTR that falls with flat impressions would be a problem: it means the title or description stopped convincing, or a rich result appeared that takes the click. That is why looking at CTR alone is not enough. It has to be read together with impressions and position.',
      ],
    },
    {
      kind: 'prose',
      label: 'what I do',
      h2: 'What I do when I read it.',
      paras: [
        'I separate the queries by intent. The commercial ones are the ones that bring clients, and there I look at position and clicks. The informational ones bring impressions and little else. A general average mixes the two.',
      ],
    },
    {
      kind: 'prose',
      label: 'why I publish it',
      h2: 'Why I publish it.',
      paras: [
        "A success story that only reports the metrics that went up is not reporting. If you see one that doesn't show CTR, ask about it.",
      ],
    },
    {
      kind: 'cards',
      label: 'the cases',
      h2: 'The cases',
      items: [
        {
          tag: 'Case 01',
          title: 'B2B SaaS · Denmark',
          blurb: 'Impressions 584K → 885K.',
          id: 'case-saas',
        },
        {
          tag: 'Case 02',
          title: 'Law firm · Chile',
          blurb: 'Position 19.8 → 8.5.',
          id: 'case-legal',
        },
        {
          tag: 'Case 03',
          title: 'Food and nutrition',
          blurb: '0 → 4 enquiries in three months.',
          id: 'case-food',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  crumb: {
    id: 'field-notes',
    label: 'Field notes',
  },
};

const glossary: BlockPage = {
  locale: 'en',
  meta: {
    title: 'SEO glossary: dictionary of terms from A to Z | Indexa',
    description:
      'Glossary of technical and international SEO: canonical, hreflang, indexing, CTR, Core Web Vitals and more, with short definitions.',
  },
  kicker: 'Glossary',
  name: 'SEO glossary',
  h1: 'SEO dictionary from A to Z.',
  sub: 'One term per entry, with a short definition and no extra jargon.',
  schema: 'page',
  blocks: [
    {
      kind: 'glossary',
      label: 'terms',
      h2: 'Terms',
      items: [
        {
          term: 'Average position',
          def: "The average of a site's position across all the queries that showed it. It is not the ranking of one term.",
        },
        {
          term: 'Baseline',
          def: 'A measurement taken before the change, against which the result is compared. It is declared with its periods and its source.',
        },
        {
          term: 'Cannibalisation',
          def: 'Two pages on the same site competing for the same query, so that neither ranks well. On multi-market sites it happens between locales.',
        },
        {
          term: 'Canonical',
          def: 'A signal that says which is the preferred version of a page when duplicates exist. It should not point to a redirect.',
        },
        {
          term: 'Core Web Vitals',
          def: 'Three page-experience metrics (loading, interactivity and visual stability) that are better measured with field data than with lab tests.',
        },
        {
          term: 'Crawl',
          def: "The path a search engine takes through a site's pages by following links and sitemaps.",
        },
        {
          term: 'Crawl budget',
          def: 'The number of pages Google is willing to crawl on a site in a period. It matters on large sites or sites with many generated pages.',
        },
        {
          term: 'CTR',
          def: 'The percentage of impressions that end in a click. It can fall when the site appears for broader queries, even though clicks rise.',
        },
        {
          term: 'hreflang',
          def: 'An annotation that relates the versions of a page in different languages or regions. It is only honoured if every page in the cluster points to all the others.',
        },
        {
          term: 'Impressions',
          def: 'The number of times a page appeared in a search result, whether or not it was clicked.',
        },
        {
          term: 'Indexing',
          def: 'The process by which Google stores a page so it can show it in results. Being crawled is not the same as being indexed.',
        },
        {
          term: '301 redirect',
          def: 'A permanent redirect from one URL to another. Used in migrations to keep what has been earned.',
        },
        {
          term: 'Search Console',
          def: "Google's free tool that reports a site's impressions, clicks, position and indexing coverage.",
        },
        {
          term: 'Search intent',
          def: "What the searcher wants to achieve: to learn, to compare or to hire. It doesn't translate word for word between languages.",
        },
        {
          term: 'SERP',
          def: "A search engine's results page for a query.",
        },
        {
          term: 'Sitemap',
          def: 'A file that lists the URLs you want a search engine to crawl.',
        },
        {
          term: 'Structured data',
          def: 'Markup (schema.org) that declares what a page or an organisation is, so search engines and assistants read it without interpreting.',
        },
      ],
    },
  ],
  ctaPrimary: {
    label: 'Free diagnosis',
    to: 'diagnosis',
  },
  crumb: {
    id: 'field-notes',
    label: 'Field notes',
  },
};

export const enBlocks = {
  'industry-ecommerce': industryEcommerce,
  'industry-machinery': industryMachinery,
  'industry-education': industryEducation,
  'industry-legal': industryLegal,
  'industry-saas': industrySaas,
  'industry-food': industryFood,
  about: about,
  pricing: pricing,
  diagnosis: diagnosis,
  'field-notes': fieldNotes,
  'note-ctr': noteCtr,
  glossary: glossary,
} as const;
