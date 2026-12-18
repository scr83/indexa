import type { BlockPage, CasePage, Content, ServicePage } from '@/content/types';
import { BLOG_UI, postsFor, type Post, type PostCopy } from '@/content/blog';
import { SITE, url } from './site';
import { requirePath, type Locale, type PageId } from './routes';

const ORG_ID = `${SITE.origin}/#organization`;
const PERSON_ID = `${SITE.origin}/#sebastian`;
const UNIVERSITY_ID = `${SITE.origin}/#uv`;

/* JSON-LD graph. Kept in one place so the EN and SR pages can't drift apart,
   and so the @id values stay stable across locales — the Organization and
   Person are the same entities whichever page you land on. */

export function buildGraph(c: Content) {
  const orgId = ORG_ID;
  const personId = PERSON_ID;

  const services =
    c.locale === 'en'
      ? [
          'Technical SEO',
          'International and multilingual SEO',
          'SEO consulting for in-house teams',
          'SEO migration and indexation recovery',
        ]
      : [
          'Tehnički SEO',
          'Međunarodni i višejezični SEO',
          'SEO konsultacije za interne timove',
          'SEO migracije i oporavak indeksiranja',
        ];

  const knowsAbout =
    c.locale === 'en'
      ? ['Technical SEO', 'International SEO', 'Multilingual SEO', 'Site migrations', 'Structured data']
      : ['Tehnički SEO', 'Međunarodni SEO', 'Višejezični SEO', 'Migracije sajtova', 'Strukturirani podaci'];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': orgId,
        name: SITE.name,
        description: c.meta.description,
        url: url('/'),
        email: SITE.email,
        founder: { '@id': personId },
        knowsLanguage: ['en', 'es', 'sr'],
        /* The two regions, then the countries. areaServed is a factual claim
           about where the service is offered — it is not a ranking lever, so
           naming Bulgaria does not produce Bulgarian rankings. Chile, Denmark
           and Australia are markets with delivered work; the Balkan entries
           are the regional market this business is positioned for. */
        areaServed: [
          { '@type': 'Place', name: 'Europe' },
          { '@type': 'Place', name: 'Latin America' },
          ...[
            'RS', // Serbia
            'BA', // Bosnia and Herzegovina
            'ME', // Montenegro
            'HR', // Croatia
            'MK', // North Macedonia
            'SI', // Slovenia
            'RO', // Romania
            'BG', // Bulgaria
            'DK', // Denmark
            'CL', // Chile
            'AU', // Australia
          ].map((c) => ({ '@type': 'Country', identifier: c })),
        ],
        logo: {
          '@type': 'ImageObject',
          url: url('/logo-512.png'),
          width: 512,
          height: 512,
        },
        image: url('/logo-512.png'),
        sameAs: [SITE.linkedinUrl, SITE.reportrUrl],
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE.locality,
          addressCountry: SITE.country,
        },
        identifier: [
          { '@type': 'PropertyValue', name: 'Matični broj', value: SITE.registrationNumber },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: c.services.label,
          itemListElement: services.map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
          })),
        },
        /* The three engagement lanes, named but not priced. The prices came
           out of the page on 2026-11-30, and a price left in the markup that
           a visitor cannot see on the page is a structured-data violation as
           well as a promise nobody made. */
        makesOffer: c.work.lanes.map((lane) => ({
          '@type': 'Offer',
          name: lane.title,
          itemOffered: { '@type': 'Service', name: lane.title, provider: { '@id': orgId } },
        })),
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Sebastián Contreras Ríos',
        jobTitle: c.locale === 'en' ? 'SEO consultant' : 'SEO konsultant',
        worksFor: { '@id': orgId },
        knowsLanguage: ['en', 'es', 'sr'],
        knowsAbout,
        sameAs: [SITE.linkedinUrl, SITE.githubUrl],
        /* The site's whole argument is that this work is engineering rather
           than marketing. alumniOf and hasCredential are what turn that from
           an adjective into a property a machine can check against a real
           institution — the one claim on the page with an external referent. */
        alumniOf: { '@id': UNIVERSITY_ID },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'Ingeniería Civil',
          /* Left in Spanish on purpose. Chile's "Ingeniería Civil" is a
             six-year professional engineering degree, not the construction
             discipline that "civil engineering" names in English or
             "građevinarstvo" in Serbian; translating it would misstate it. */
          credentialCategory: 'degree',
          educationalLevel: 'Professional degree',
          recognizedBy: { '@id': UNIVERSITY_ID },
        },
      },
      {
        '@type': 'CollegeOrUniversity',
        '@id': UNIVERSITY_ID,
        name: 'Universidad de Valparaíso',
        url: 'https://www.uv.cl',
        sameAs: 'https://www.uv.cl',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Valparaíso',
          addressCountry: 'CL',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${url(c.path)}#website`,
        url: url(c.path),
        name: SITE.name,
        inLanguage: c.htmlLang,
        publisher: { '@id': orgId },
      },
    ],
  };
}

/* ───────────────────── subpage graphs ─────────────────────
   Both reuse the organization and person by @id rather than restating them,
   so there is exactly one Organization entity across the whole site however
   many pages get added. */

const orgRef = { '@id': ORG_ID };

export function breadcrumb(locale: Locale, trail: { name: string; id: PageId }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: url(requirePath(t.id, locale)),
    })),
  };
}

export function buildServiceGraph(c: Content, p: ServicePage, pageId: PageId) {
  const pageUrl = url(requirePath(pageId, c.locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: p.meta.title,
        description: p.meta.description,
        inLanguage: c.htmlLang,
        isPartOf: { '@id': `${url(requirePath('home', c.locale))}#website` },
        publisher: orgRef,
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: p.h1,
        description: p.meta.description,
        serviceType: p.kicker.replace(/^[\d\s·]+/, ''),
        provider: orgRef,
        areaServed: [
          { '@type': 'Place', name: 'Europe' },
          { '@type': 'Place', name: 'Latin America' },
        ],
        availableLanguage: ['en', 'es', 'sr'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: p.does.h2,
          itemListElement: p.does.tiles.map((t) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: t.label },
          })),
        },
      },
      /* Every answer is already in the DOM, so this marks up what the page
         actually shows rather than content hidden behind an accordion. */
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: p.faq.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
      breadcrumb(c.locale, [
        { name: SITE.name, id: 'home' },
        { name: p.name, id: pageId },
      ]),
    ],
  };
}

export function buildCaseGraph(c: Content, p: CasePage, pageId: PageId) {
  const pageUrl = url(requirePath(pageId, c.locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: p.meta.title,
        description: p.meta.description,
        inLanguage: c.htmlLang,
        isPartOf: { '@id': `${url(requirePath('home', c.locale))}#website` },
        publisher: orgRef,
        /* No Review or AggregateRating here. The client is anonymised and
           nobody has given a testimonial, so marking this up as a review
           would be a fabricated entity for a rich result. */
        about: orgRef,
      },
      breadcrumb(c.locale, [
        { name: SITE.name, id: 'home' },
        { name: p.backToIndex, id: 'results' },
        { name: p.h1, id: pageId },
      ]),
    ],
  };
}

export function buildResultsIndexGraph(c: Content, title: string, description: string) {
  const pageUrl = url(requirePath('results', c.locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: c.htmlLang,
        isPartOf: { '@id': `${url(requirePath('home', c.locale))}#website` },
        publisher: orgRef,
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#list`,
        itemListElement: c.results.cases.map((cs, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: cs.title,
          url: url(requirePath(cs.id as PageId, c.locale)),
        })),
      },
    ],
  };
}

/* Graph for the industry and company pages. The page type comes from the
   content (an industry is a Service, a field note is an Article), and any FAQ
   block is marked up as a FAQPage because its answers are in the DOM. */
export function buildBlockGraph(c: Content, p: BlockPage, pageId: PageId) {
  const pageUrl = url(requirePath(pageId, c.locale));
  const faqs = p.blocks.flatMap((b) => (b.kind === 'faq' ? b.items : []));
  const pageType =
    p.schema === 'about' ? 'AboutPage' : p.schema === 'collection' ? 'CollectionPage' : 'WebPage';

  const crumbs = [
    { name: SITE.name, id: 'home' as PageId },
    ...(p.crumb ? [{ name: p.crumb.label, id: p.crumb.id as PageId }] : []),
    { name: p.name, id: pageId },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: p.meta.title,
        description: p.meta.description,
        inLanguage: c.htmlLang,
        isPartOf: { '@id': `${url(requirePath('home', c.locale))}#website` },
        publisher: orgRef,
      },
      ...(p.schema === 'service'
        ? [
            {
              '@type': 'Service',
              '@id': `${pageUrl}#service`,
              name: p.h1,
              description: p.meta.description,
              serviceType: p.name,
              provider: orgRef,
              areaServed: [
                { '@type': 'Place', name: 'Europe' },
                { '@type': 'Place', name: 'Latin America' },
              ],
              availableLanguage: ['en', 'es', 'sr'],
            },
          ]
        : []),
      ...(p.schema === 'article'
        ? [
            {
              '@type': 'Article',
              '@id': `${pageUrl}#article`,
              headline: p.h1,
              description: p.meta.description,
              inLanguage: c.htmlLang,
              mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
              author: { '@id': PERSON_ID },
              publisher: orgRef,
            },
          ]
        : []),
      ...(faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: faqs.map((it) => ({
                '@type': 'Question',
                name: it.q,
                acceptedAnswer: { '@type': 'Answer', text: it.a },
              })),
            },
          ]
        : []),
      breadcrumb(c.locale, crumbs),
    ],
  };
}


export function buildPostGraph(c: Content, post: Post, copy: PostCopy, pageId: PageId) {
  const pageUrl = url(requirePath(pageId, c.locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline: copy.title,
        description: copy.description,
        inLanguage: c.htmlLang,
        datePublished: post.published,
        dateModified: post.updated,
        keywords: copy.tags.join(', '),
        image: {
          '@type': 'ImageObject',
          url: url(`/og/blog/${c.locale}/${pageId}`),
          width: 1200,
          height: 630,
        },
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        author: { '@id': PERSON_ID },
        publisher: orgRef,
      },
      breadcrumb(c.locale, [
        { name: SITE.name, id: 'home' as PageId },
        { name: BLOG_UI[c.locale].name, id: 'blog' as PageId },
        { name: copy.title, id: pageId },
      ]),
    ],
  };
}

export function buildBlogIndexGraph(c: Content) {
  const pageUrl = url(requirePath('blog', c.locale));
  const ui = BLOG_UI[c.locale];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${pageUrl}#blog`,
        url: pageUrl,
        name: ui.meta.title,
        description: ui.meta.description,
        inLanguage: c.htmlLang,
        publisher: orgRef,
        blogPost: postsFor(c.locale).map((p) => ({
          '@type': 'BlogPosting',
          headline: p.copy[c.locale]!.title,
          url: url(requirePath(p.id, c.locale)),
          datePublished: p.published,
        })),
      },
      breadcrumb(c.locale, [
        { name: SITE.name, id: 'home' as PageId },
        { name: ui.name, id: 'blog' as PageId },
      ]),
    ],
  };
}
